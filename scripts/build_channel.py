#!/usr/bin/env python3
"""Gera (ou atualiza) o CANAL PÚBLICO de distribuição para clientes — o conteúdo do repositório
público `dinamize-copilot-dist` (GitHub Pages + marketplace do Claude).

Só entra conteúdo autorizado para clientes:
  - plugin sanitizado (scripts/clientpkg.py) como marketplace do Claude: .claude-plugin/ + plugins/dinamize-copilot/
  - dados da extensão versionados: content/<versão>/*.json
  - pacotes para download: downloads/ (plugin do cliente e extensão) + SHA256SUMS
  - stable.json: manifesto do canal ASSINADO (ECDSA P-256) que a extensão verifica
  - index.html: página de instalação para o cliente

Uso:
  DZ_CHANNEL_SIGNING_KEY="$(cat chave.pem)" python3 scripts/build_channel.py --out ../dinamize-copilot-dist
  python3 scripts/build_channel.py --out /tmp/canal --key /caminho/chave.pem

A chave PRIVADA nunca fica no repositório. Versões antigas de content/ e downloads/ são mantidas.
"""
import argparse, base64, datetime, hashlib, json, os, pathlib, shutil, subprocess, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import clientpkg  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
CONTENT_FILES = ["routes.json", "commands.json", "guides.json"]


def canonical(obj) -> bytes:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")


def sign(payload, pem: bytes) -> str:
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.hazmat.primitives.asymmetric.utils import decode_dss_signature
    key = serialization.load_pem_private_key(pem, password=None)
    r, s = decode_dss_signature(key.sign(canonical(payload), ec.ECDSA(hashes.SHA256())))
    return base64.b64encode(r.to_bytes(32, "big") + s.to_bytes(32, "big")).decode()


def check_public_key(pem: bytes):
    """Garante que a chave privada corresponde à chave pública embutida na extensão."""
    from cryptography.hazmat.primitives import serialization
    pub = serialization.load_pem_private_key(pem, password=None).public_key().public_numbers()
    jwk = json.loads((ROOT / "content" / "content-config.json").read_text())["publicKeyJwk"]
    b = lambda i: base64.urlsafe_b64encode(i.to_bytes(32, "big")).rstrip(b"=").decode()
    if (b(pub.x), b(pub.y)) != (jwk["x"], jwk["y"]):
        sys.exit("A chave privada não corresponde à publicKeyJwk de content/content-config.json.")


def sha(p: pathlib.Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--key", help="arquivo PEM da chave privada (ou use DZ_CHANNEL_SIGNING_KEY)")
    ap.add_argument("--notes", default="")
    a = ap.parse_args()
    pem = pathlib.Path(a.key).read_bytes() if a.key else os.environ.get("DZ_CHANNEL_SIGNING_KEY", "").encode()
    if not pem.strip():
        sys.exit("Sem chave de assinatura (--key ou DZ_CHANNEL_SIGNING_KEY).")
    check_public_key(pem)

    subprocess.run([sys.executable, str(ROOT / "scripts" / "build_dist.py")], check=True, stdout=subprocess.DEVNULL)
    out = pathlib.Path(a.out).resolve()
    out.mkdir(parents=True, exist_ok=True)
    client_manifest = clientpkg.manifest()
    plugin_v = client_manifest["version"]
    ext_v = json.loads((ROOT / "chrome-extension/manifest.json").read_text())["version"]
    content_v = (ROOT / "content" / "VERSION").read_text().strip()
    cfg = json.loads((ROOT / "content" / "content-config.json").read_text())

    # 1. Marketplace do Claude com o plugin SANITIZADO (substitui sempre pela versão atual)
    pdir = out / "plugins" / "dinamize-copilot"
    if pdir.exists():
        shutil.rmtree(pdir)
    files = clientpkg.build_files()
    hits = clientpkg.forbidden_hits(files)
    if hits:
        sys.exit("Termos internos no pacote do cliente:\n  " + "\n  ".join(hits))
    for rel, data in files.items():
        dest = pdir / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
    market = json.loads((ROOT / ".claude-plugin" / "marketplace.json").read_text())
    for p in market["plugins"]:
        if p["source"] == "./plugins/dinamize":
            p.update({field: client_manifest[field] for field in ("name", "displayName", "description")})
            p["source"] = "./plugins/dinamize-copilot"
    market["version"] = plugin_v
    market["description"] = "Plugin oficial Dinamize Copilot para clientes Dinamize (canal público de distribuição)."
    (out / ".claude-plugin").mkdir(exist_ok=True)
    (out / ".claude-plugin" / "marketplace.json").write_text(json.dumps(market, ensure_ascii=False, indent=2) + "\n")

    # 2. Conteúdo da extensão versionado (versões antigas são mantidas)
    cdir = out / "content" / content_v
    cdir.mkdir(parents=True, exist_ok=True)
    content_files = {}
    for f in CONTENT_FILES:
        shutil.copyfile(ROOT / "content" / f, cdir / f)
        content_files[f] = {"path": f"content/{content_v}/{f}", "sha256": sha(cdir / f)}

    # 3. Downloads
    ddir = out / "downloads"
    ddir.mkdir(exist_ok=True)
    names = {"plugin": f"dinamize-copilot-cliente-v{plugin_v}.zip", "extension": f"dinamize-copilot-chrome-v{ext_v}.zip"}
    for n in names.values():
        shutil.copyfile(ROOT / "dist" / n, ddir / n)
    sums = sorted(p for p in ddir.glob("*.zip"))
    (ddir / "SHA256SUMS.txt").write_text("".join(f"{sha(p)}  {p.name}\n" for p in sums))

    # 4. Manifesto assinado
    payload = {
        "schema": 1,
        "channel": "stable",
        "publishedAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "content": {"version": content_v, "files": content_files},
        "plugin": {"version": plugin_v, "minVersion": plugin_v, "download": f"downloads/{names['plugin']}",
                   "sha256": sha(ddir / names["plugin"]), "marketplace": cfg.get("marketplace")},
        "extension": {"version": ext_v, "download": f"downloads/{names['extension']}", "sha256": sha(ddir / names["extension"])},
        "notes": a.notes,
    }
    (out / "stable.json").write_text(json.dumps({"payload": payload, "signature": sign(payload, pem)}, ensure_ascii=False, indent=2) + "\n")

    # 5. Página de instalação + README + .nojekyll
    tpl = (ROOT / "distribution" / "site" / "index.html").read_text(encoding="utf-8")
    page = (tpl.replace("{{PLUGIN_VERSION}}", plugin_v).replace("{{EXT_VERSION}}", ext_v)
               .replace("{{PLUGIN_ZIP}}", f"downloads/{names['plugin']}").replace("{{EXT_ZIP}}", f"downloads/{names['extension']}")
               .replace("{{MARKETPLACE}}", cfg.get("marketplace") or ""))
    (out / "index.html").write_text(page, encoding="utf-8")
    shutil.copyfile(ROOT / "distribution" / "site" / "README.md", out / "README.md")
    (out / ".nojekyll").write_text("")
    print(f"Canal gerado em {out}: conteúdo {content_v}, plugin {plugin_v}, extensão {ext_v}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
