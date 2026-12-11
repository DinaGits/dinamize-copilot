#!/usr/bin/env python3
"""Copia content/*.json para chrome-extension/data/ e gera o manifesto de versão com SHA-256.

A versão do conteúdo vem de content/VERSION (pode avançar sem nova versão da extensão).
content/content-config.json (canal de atualização + chave PÚBLICA) é copiado para a extensão.
A publicação no canal assinado é feita por scripts/build_channel.py.
"""
import hashlib, json, pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC, DST = ROOT / "content", ROOT / "chrome-extension" / "data"
FILES = ["routes.json", "commands.json", "guides.json"]

def main() -> int:
    version = (SRC / "VERSION").read_text().strip()
    DST.mkdir(parents=True, exist_ok=True)
    hashes = {}
    for f in FILES:
        shutil.copyfile(SRC / f, DST / f)
        hashes[f] = hashlib.sha256((DST / f).read_bytes()).hexdigest()
    manifest = {"version": version, "files": hashes}
    (DST / "content-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    shutil.copyfile(SRC / "content-config.json", DST / "content-config.json")
    print(f"conteúdo {version}: " + ", ".join(f"{k}={v[:10]}" for k, v in hashes.items()))
    return 0

if __name__ == "__main__":
    sys.exit(main())
