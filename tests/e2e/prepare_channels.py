#!/usr/bin/env python3
"""Prepara canais de teste para o E2E: /tmp/canal (atual), /tmp/canal2 (conteúdo 0.x.y+1 e plugin maior)
e /tmp/canal_bad (adulterado). Requer a chave privada do canal: --key caminho.pem"""
import argparse, hashlib, json, pathlib, shutil, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from build_channel import sign  # noqa: E402
ap = argparse.ArgumentParser(); ap.add_argument("--key", required=True); a = ap.parse_args()
pem = pathlib.Path(a.key).read_bytes()
for d in ("/tmp/canal", "/tmp/canal2", "/tmp/canal_bad"): shutil.rmtree(d, ignore_errors=True)
subprocess.run([sys.executable, str(ROOT / "scripts/build_channel.py"), "--out", "/tmp/canal", "--key", a.key], check=True)
shutil.copytree("/tmp/canal", "/tmp/canal2")
m = json.load(open("/tmp/canal/stable.json")); p = m["payload"]
cur = p["content"]["version"].split("."); nv = ".".join(cur[:2] + [str(int(cur[2]) + 1)])
pv = p["plugin"]["version"].split("."); npv = ".".join([pv[0], str(int(pv[1]) + 1), "0"])
out = pathlib.Path(f"/tmp/canal2/content/{nv}"); out.mkdir(parents=True)
files = {}
for f in ("routes.json", "commands.json", "guides.json"):
    t = (ROOT / "content" / f).read_text()
    if f == "commands.json":
        d = json.loads(t); d["commands"][0]["nome"] += f" (atualizado {nv})"; t = json.dumps(d, ensure_ascii=False)
    (out / f).write_text(t); files[f] = {"path": f"content/{nv}/{f}", "sha256": hashlib.sha256(t.encode()).hexdigest()}
p["content"] = {"version": nv, "files": files}; p["plugin"]["version"] = p["plugin"]["minVersion"] = npv
json.dump({"payload": p, "signature": sign(p, pem)}, open("/tmp/canal2/stable.json", "w"), ensure_ascii=False)
shutil.copytree("/tmp/canal2", "/tmp/canal_bad"); b = json.load(open("/tmp/canal_bad/stable.json"))
b["payload"]["content"]["version"] += "9"; json.dump(b, open("/tmp/canal_bad/stable.json", "w"))
print("canais prontos:", nv, npv)
