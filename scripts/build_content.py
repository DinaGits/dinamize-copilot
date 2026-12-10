#!/usr/bin/env python3
"""Copia content/*.json para chrome-extension/data/ e gera o manifesto de versão com SHA-256.

O mesmo manifesto (content-manifest.json) pode ser publicado junto com os JSON em um host
estático aprovado; a extensão só aceita a atualização se os hashes conferirem.
"""
import hashlib, json, pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC, DST = ROOT / "content", ROOT / "chrome-extension" / "data"
FILES = ["routes.json", "commands.json", "guides.json"]

def main() -> int:
    version = json.loads((ROOT / "chrome-extension" / "manifest.json").read_text())["version"]
    DST.mkdir(parents=True, exist_ok=True)
    hashes = {}
    for f in FILES:
        shutil.copyfile(SRC / f, DST / f)
        hashes[f] = hashlib.sha256((DST / f).read_bytes()).hexdigest()
    manifest = {"version": version, "files": hashes}
    (DST / "content-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    cfg = DST / "content-config.json"
    if not cfg.exists():
        cfg.write_text(json.dumps({"remoteManifestUrl": None,
            "_nota": "Defina a URL HTTPS do content-manifest.json publicado em host aprovado e adicione o host em host_permissions."}, ensure_ascii=False, indent=2) + "\n")
    print(f"conteúdo {version}: " + ", ".join(f"{k}={v[:10]}" for k, v in hashes.items()))
    return 0

if __name__ == "__main__":
    sys.exit(main())
