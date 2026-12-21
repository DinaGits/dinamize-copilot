#!/usr/bin/env python3
"""Gera o pacote candidato em dist/ a partir do commit atual (reprodutível, sem rede).

Saídas:
- dinamize-copilot-interno-vX.zip   plugin completo (uso interno da Dinamize)
- dinamize-copilot-cliente-vX.zip   plugin sanitizado (upload manual: Personalizar > Plugins > Enviar)
- marketplace-publico/              árvore pronta para o repositório público de distribuição
                                    (.claude-plugin/marketplace.json + plugins/dinamize-copilot/)
- SHA256SUMS.txt e MANIFEST.json    checksums e commit de origem

Nada é publicado aqui. Falha se algum termo interno ou nome anterior chegar ao pacote público.
Timestamps fixos nos ZIPs: o mesmo commit gera os mesmos bytes.
"""
import argparse, hashlib, json, pathlib, shutil, subprocess, sys, zipfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import clientpkg  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
PLUGIN = clientpkg.PLUGIN
DIST = ROOT / "dist"
FIXED = (2026, 1, 1, 0, 0, 0)
MARKETPLACE_PUBLICO = {
    "name": "dinamize",
    "owner": {"name": "Dinamize"},
    "metadata": {"description": "Plugins oficiais da Dinamize para o Claude."},
    "plugins": [{"name": "dinamize-copilot", "source": "./plugins/dinamize-copilot",
                 "description": "Especialista em Dinamize Marketing e CRM para o Claude."}],
}


def git_sha() -> str:
    try:
        sha = subprocess.run(["git", "-C", str(ROOT), "rev-parse", "HEAD"], capture_output=True, text=True, check=True).stdout.strip()
        dirty = subprocess.run(["git", "-C", str(ROOT), "status", "--porcelain"], capture_output=True, text=True).stdout.strip()
        return sha + ("-dirty" if dirty else "")
    except Exception:  # noqa: BLE001
        return "desconhecido"


def write_zip(out: pathlib.Path, files: dict):
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for rel in sorted(files):
            info = zipfile.ZipInfo(rel, FIXED)
            info.external_attr = 0o644 << 16
            z.writestr(info, files[rel])


def sha256(p: pathlib.Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--allow-dirty", action="store_true", help="Permite gerar com alterações não commitadas (apenas testes locais).")
    args = ap.parse_args()
    sha = git_sha()
    if sha.endswith("-dirty") and not args.allow_dirty:
        print("Árvore com alterações não commitadas: pacote candidato exige commit identificado (use --allow-dirty só para teste local).")
        return 1
    version = clientpkg.manifest()["version"]
    internal = {p.relative_to(PLUGIN).as_posix(): p.read_bytes() for p in sorted(PLUGIN.rglob("*"))
                if p.is_file() and not clientpkg.is_hidden(p.relative_to(PLUGIN).as_posix())}
    public = clientpkg.build_files()
    hits = clientpkg.forbidden_hits(public)
    if hits:
        print("Termos internos no pacote público:", *hits, sep="\n  ")
        return 1
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    write_zip(DIST / f"dinamize-copilot-interno-v{version}.zip", internal)
    write_zip(DIST / f"dinamize-copilot-cliente-v{version}.zip", public)
    mp = DIST / "marketplace-publico"
    for rel, data in public.items():
        dest = mp / "plugins" / "dinamize-copilot" / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
    (mp / ".claude-plugin").mkdir(parents=True)
    (mp / ".claude-plugin" / "marketplace.json").write_text(json.dumps(MARKETPLACE_PUBLICO, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for name in ("README.md",):
        src = PLUGIN / name
        if src.exists():
            (mp / name).write_bytes(clientpkg.sanitize(src.read_text(encoding="utf-8"), clientpkg.config()).encode())
    lic = ROOT / "LICENSE"
    if lic.exists():
        shutil.copy(lic, mp / "LICENSE")
    sums = sorted(p for p in DIST.rglob("*") if p.is_file())
    lines = [f"{sha256(p)}  {p.relative_to(DIST).as_posix()}" for p in sums]
    (DIST / "SHA256SUMS.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
    (DIST / "MANIFEST.json").write_text(json.dumps({
        "plugin": "dinamize-copilot", "versao": version, "commit_origem": sha,
        "arquivos_pacote_publico": len(public), "politica": "candidato para homologação; publicação exige aprovação do mantenedor",
    }, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Pacote candidato {version} gerado em dist/ (commit {sha[:12]}).")
    print(*lines, sep="\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
