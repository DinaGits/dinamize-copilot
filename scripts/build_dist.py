#!/usr/bin/env python3
"""Gera os pacotes de distribuição em dist/.

- dinamize-copilot-interno-vX.zip  : plugin completo (time Dinamize)
- dinamize-copilot-cliente-vX.zip  : plugin sanitizado para clientes (scripts/clientpkg.py)
- dinamize-copilot-chrome-vX.zip   : extensão pronta para "Carregar sem compactação" ou Chrome Web Store
- SHA256SUMS.txt
"""
import argparse, hashlib, json, pathlib, subprocess, sys, zipfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import clientpkg  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
PLUGIN, EXT, DIST = ROOT / "plugins" / "dinamize", ROOT / "chrome-extension", ROOT / "dist"

STUB = ("# Arquivo interno não distribuído\n\n"
        "Este arquivo existe apenas no pacote interno da Dinamize. No pacote do cliente, registre "
        "aprendizados e o ponto de parada na memória operacional (pasta `AGENTE_DINAMIZE`, ver "
        "`skills/dinamize-copilot/references/00-memoria-operacional.md`) ou informe o CS Dinamize.\n")

def is_hidden(rel: str) -> bool:
    return any(part.startswith(".") and part != ".claude-plugin" for part in rel.split("/"))

def zipdir(src: pathlib.Path, out: pathlib.Path, skip=frozenset(), stub=False, overrides=None):
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(src.rglob("*")):
            rel = p.relative_to(src).as_posix()
            if p.is_dir() or is_hidden(rel):
                continue
            if rel in skip:
                if stub and rel.endswith(".md"):
                    z.writestr(rel, STUB)  # mantém o caminho para não quebrar referências
                continue
            if overrides and rel in overrides:
                z.writestr(rel, overrides[rel])
            else:
                z.write(p, rel)

def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--homologacao", action="store_true", help="Desativa o canal público no ZIP da extensão.")
    args = parser.parse_args()
    subprocess.run([sys.executable, str(ROOT / "scripts" / "build_content.py")], check=True)
    internal_v = json.loads((PLUGIN / ".claude-plugin" / "plugin.json").read_text())["version"]
    DIST.mkdir(exist_ok=True)
    client_v = clientpkg.manifest()["version"]
    ext_v = json.loads((EXT / "manifest.json").read_text())["version"]
    outs = [
        DIST / f"dinamize-copilot-interno-v{internal_v}.zip",
        DIST / f"dinamize-copilot-cliente-v{client_v}.zip",
        DIST / f"dinamize-copilot-chrome-v{ext_v}.zip",
    ]
    zipdir(PLUGIN, outs[0])
    files = clientpkg.build_files()
    hits = clientpkg.forbidden_hits(files)
    if hits:
        print("Termos proibidos no pacote do cliente:", *hits, sep="\n  "); return 1
    with zipfile.ZipFile(outs[1], "w", zipfile.ZIP_DEFLATED) as z:
        for rel, data in files.items():
            z.writestr(rel, data)
    overrides = {}
    if args.homologacao:
        path = "data/content-config.json"
        cfg = json.loads((EXT / path).read_text())
        for field in ("marketplace", "installPageUrl", "channelUrl"):
            cfg[field] = None
        overrides[path] = json.dumps(cfg, ensure_ascii=False)
    zipdir(EXT, outs[2], {"README.md"}, overrides=overrides)
    sums = "".join(f"{hashlib.sha256(o.read_bytes()).hexdigest()}  {o.name}\n" for o in outs)
    (DIST / "SHA256SUMS.txt").write_text(sums)
    print(sums)
    return 0

if __name__ == "__main__":
    sys.exit(main())
