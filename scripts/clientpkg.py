"""Gera o conteúdo do pacote público (clientes) a partir de plugins/dinamize-copilot/.

O repositório é a única fonte de verdade. Esta etapa NÃO altera o repositório: aplica as
substituições de distribution/sanitize-cliente.json em texto, pula arquivos ocultos e
exclusões opcionais (distribution/exclude-cliente.txt, se existir) e devolve um dicionário
caminho -> bytes. Depois da sanitização, nenhum termo de 'proibidos' pode sobrar.
"""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parents[1]
PLUGIN = ROOT / "plugins" / "dinamize-copilot"
DISTCFG = ROOT / "distribution"
TEXT_SUFFIXES = {".md", ".json", ".txt", ".html"}
# Nomes anteriores do produto: proibidos em qualquer pacote comercial.
OLD_NAMES = re.compile(r"(?i)(?<![a-z])(nexos|nexus)")
EMAIL = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
ALLOWED_EMAIL_SUFFIX = ("@exemplo.com.br", "@example.com", "@dinamize.com.br")


def config():
    return json.loads((DISTCFG / "sanitize-cliente.json").read_text(encoding="utf-8"))


def excluded():
    f = DISTCFG / "exclude-cliente.txt"
    if not f.exists():
        return set()
    return {l.strip() for l in f.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")}


def manifest():
    return json.loads((PLUGIN / ".claude-plugin" / "plugin.json").read_text(encoding="utf-8"))


def is_hidden(rel: str) -> bool:
    return any(part.startswith(".") and part != ".claude-plugin" for part in rel.split("/"))


def sanitize(text: str, cfg) -> str:
    for pat, rep in cfg["substituicoes"]:
        text = re.sub(pat, rep, text)
    return text


def build_files():
    """Retorna dict caminho_relativo -> bytes do pacote público."""
    cfg, skip = config(), excluded()
    out = {}
    for p in sorted(PLUGIN.rglob("*")):
        rel = p.relative_to(PLUGIN).as_posix()
        if p.is_dir() or is_hidden(rel) or rel in skip:
            continue
        data = p.read_bytes()
        if p.suffix in TEXT_SUFFIXES:
            data = sanitize(data.decode("utf-8"), cfg).encode("utf-8")
        out[rel] = data
    return out


def forbidden_hits(files):
    terms = [t.lower() for t in config()["proibidos"]]
    hits = []
    for rel, data in files.items():
        if pathlib.Path(rel).suffix not in TEXT_SUFFIXES:
            continue
        text = data.decode("utf-8", "ignore")
        low = text.lower()
        hits += [f"{rel}: termo interno '{t}'" for t in terms if t in low]
        if OLD_NAMES.search(text):
            hits.append(f"{rel}: nome anterior do produto")
        for e in set(EMAIL.findall(text)):
            if not e.lower().endswith(ALLOWED_EMAIL_SUFFIX):
                hits.append(f"{rel}: e-mail '{e}'")
    return hits
