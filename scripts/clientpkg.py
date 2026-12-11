"""Monta o conteúdo do pacote do CLIENTE a partir de plugins/dinamize/ (sem alterar o repositório).

1. Remove/stuba os arquivos de distribution/exclude-cliente.txt.
2. Aplica as substituições de distribution/sanitize-cliente.json em arquivos de texto.
3. Usa um manifesto específico do cliente.
4. Insere os overlays (regras específicas do cliente) no início do arquivo indicado, após o título.
"""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parents[1]
PLUGIN = ROOT / "plugins" / "dinamize"
DISTCFG = ROOT / "distribution"
TEXT_SUFFIXES = {".md", ".json", ".txt", ".html"}
STUB = ("# Arquivo interno não distribuído\n\n"
        "Este arquivo existe apenas no pacote interno da Dinamize. No pacote do cliente, "
        "entregue o resumo da tarefa na própria conversa ou, com autorização do usuário, use a memória operacional "
        "(ver `skills/dinamize-copilot/references/00-memoria-operacional.md`).\n")

def config():
    return json.loads((DISTCFG / "sanitize-cliente.json").read_text(encoding="utf-8"))

def manifest():
    return json.loads((DISTCFG / "plugin-cliente.json").read_text(encoding="utf-8"))

def excluded():
    return {l.strip() for l in (DISTCFG / "exclude-cliente.txt").read_text(encoding="utf-8").splitlines()
            if l.strip() and not l.startswith("#")}

def is_hidden(rel: str) -> bool:
    return any(part.startswith(".") and part != ".claude-plugin" for part in rel.split("/"))

def sanitize(text: str, cfg) -> str:
    for pat, rep in cfg["substituicoes"]:
        text = re.sub(pat, rep, text)
    return text

def apply_overlay(text: str, overlay: str) -> str:
    lines = text.split("\n")
    i = next((n for n, l in enumerate(lines) if l.startswith("# ")), -1)
    return "\n".join(lines[: i + 1] + ["", overlay.rstrip("\n"), ""] + lines[i + 1 :])

def build_files():
    """Retorna dict caminho_relativo -> bytes do pacote do cliente."""
    cfg, skip = config(), excluded()
    client_manifest = manifest()
    out = {}
    for p in sorted(PLUGIN.rglob("*")):
        rel = p.relative_to(PLUGIN).as_posix()
        if p.is_dir() or is_hidden(rel):
            continue
        if rel in skip:
            if rel.endswith(".md"):
                out[rel] = STUB.encode()
            continue
        if rel == ".claude-plugin/plugin.json":
            out[rel] = (json.dumps(client_manifest, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
            continue
        data = p.read_bytes()
        if p.suffix in TEXT_SUFFIXES:
            text = sanitize(data.decode("utf-8"), cfg)
            if rel == "skills/dinamize-nexos-jr/SKILL.md":
                text, count = re.subn(
                    r"(?m)^- Versão instalada do plugin Dinamize Copilot: \*\*[0-9.]+\*\*\.$",
                    f"- Versão instalada do plugin Dinamize Copilot — Clientes: **{client_manifest['version']}**.",
                    text,
                )
                if count != 1:
                    raise ValueError("Declaração de versão da skill de entrada ausente ou duplicada")
            if rel in cfg.get("overlays", {}):
                text = apply_overlay(text, (DISTCFG / cfg["overlays"][rel]).read_text(encoding="utf-8"))
            data = text.encode("utf-8")
        out[rel] = data
    return out

def forbidden_hits(files):
    terms = [t.lower() for t in config()["proibidos"]]
    hits = []
    for rel, data in files.items():
        low = data.decode("utf-8", "ignore").lower() if pathlib.Path(rel).suffix in TEXT_SUFFIXES else ""
        hits += [f"{rel}: {t}" for t in terms if t in low]
    return hits
