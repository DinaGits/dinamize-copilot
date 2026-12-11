"""Prepara o canal simulado e uma cópia da extensão para a chave efêmera."""
import base64
import copy
import hashlib
import json
import pathlib
import shutil
import sys

from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import ec

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from build_channel import CONTENT_FILES, sign  # noqa: E402


def prepare(workdir):
    extension = workdir / "extension"
    shutil.copytree(ROOT / "chrome-extension", extension)
    key = ec.generate_private_key(ec.SECP256R1())
    numbers = key.public_key().public_numbers()
    pem = key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8,
                            serialization.NoEncryption())

    def encode(coordinate):
        return base64.urlsafe_b64encode(coordinate.to_bytes(32, "big")).decode().rstrip("=")

    config = extension / "data" / "content-config.json"
    cfg = json.loads(config.read_text())
    cfg["publicKeyJwk"] = {"kty": "EC", "crv": "P-256", "x": encode(numbers.x), "y": encode(numbers.y)}
    config.write_text(json.dumps(cfg))

    channel = workdir / "channel"
    current = (ROOT / "content" / "VERSION").read_text().strip()
    major, minor, patch = map(int, current.split("."))
    version = f"{major}.{minor}.{patch + 1}"
    plugin = json.loads((ROOT / "plugins/dinamize/.claude-plugin/plugin.json").read_text())["version"]
    major, minor, _ = map(int, plugin.split("."))
    next_plugin = f"{major}.{minor + 1}.0"
    content = channel / "content" / version
    content.mkdir(parents=True)
    files = {}
    for name in CONTENT_FILES:
        data = (ROOT / "content" / name).read_bytes()
        if name == "commands.json":
            commands = json.loads(data)
            commands["commands"][0]["nome"] += f" (atualizado {version})"
            data = json.dumps(commands, ensure_ascii=False).encode()
        path = content / name
        path.write_bytes(data)
        files[name] = {"path": path.relative_to(channel).as_posix(), "sha256": hashlib.sha256(data).hexdigest()}
    payload = {
        "schema": 1,
        "channel": "stable",
        "publishedAt": "2026-12-11T00:00:00Z",
        "content": {"version": version, "files": files},
        "plugin": {"version": next_plugin, "minVersion": next_plugin},
    }
    manifest = {"payload": payload, "signature": sign(payload, pem)}
    (channel / "stable.json").write_text(json.dumps(manifest, ensure_ascii=False))
    bad_channel = workdir / "tampered"
    bad_channel.mkdir()
    tampered = copy.deepcopy(manifest)
    tampered["payload"]["content"]["version"] += "9"
    (bad_channel / "stable.json").write_text(json.dumps(tampered, ensure_ascii=False))
    return extension, channel, bad_channel, current, version, next_plugin
