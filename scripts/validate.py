#!/usr/bin/env python3
"""Validação estrutural do repositório (CI e antes de cada PR).

Verifica: manifestos e marketplace, versões, frontmatter das skills, referências quebradas,
nomes anteriores do produto, segredos, duplicidades, registros de treinamento, cenários de
avaliação e o pacote público sanitizado. É uma validação ESTRUTURAL: não substitui a homologação
real no Claude e na Dinamize.
"""
import hashlib, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import clientpkg  # noqa: E402

PLUGINS = {"dinamize-copilot": ROOT / "plugins" / "dinamize-copilot",
           "dinamize-copilot-treinamento": ROOT / "plugins" / "dinamize-copilot-treinamento"}
TEXT = {".md", ".json", ".txt", ".html", ".yml", ".yaml", ".py"}
SEMVER = re.compile(r"^\d+\.\d+\.\d+$")
SECRET = re.compile(r"(ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-ant-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|"
                    r"-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[baprs]-[A-Za-z0-9-]{10,}|https?://[^/\s:@]+:[^@\s/]+@)")
EVIDENCE = {"VP", "DO", "PV", "IN", "ND", "PE"}
TIPOS = {"conhecimento-novo", "correcao", "otimizacao", "validacao", "hipotese", "desatualizado"}
STATUS = {"inbox", "pending-validation", "validated", "incorporated", "rejected", "obsolete"}
SECTIONS = {  # grupos de palavras exigidas nos títulos de cada skill de operação
    "objetivo": r"objetivo", "escopo": r"escopo", "pré-requisitos": r"pr[ée]-?requisitos|requisitos",
    "procedimento": r"procedimento|fluxo", "segurança": r"seguran[cç]a|travas",
    "conclusão": r"conclus[aã]o|encerramento|entrega", "erros": r"erros|limita[cç][õo]es",
}
SECTIONS_EXEMPT = {"dinamize-menu"}

errors, warnings = [], []
rel = lambda p: p.relative_to(ROOT).as_posix()


def err(msg): errors.append(msg)
def warn(msg): warnings.append(msg)


def load(p):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception as e:  # noqa: BLE001
        err(f"JSON inválido: {rel(p)} ({e})")


def frontmatter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None
    fm = {}
    for line in m.group(1).splitlines():
        k, _, v = line.partition(":")
        fm[k.strip()] = v.strip().strip('"')
    return fm


def files(base, suffixes=TEXT):
    return [p for p in sorted(base.rglob("*")) if p.is_file() and p.suffix in suffixes and ".git" not in p.parts]


def check_manifests():
    market = load(ROOT / ".claude-plugin" / "marketplace.json")
    versions = {}
    for name, d in PLUGINS.items():
        m = load(d / ".claude-plugin" / "plugin.json")
        if not m:
            continue
        if m.get("name") != name:
            err(f"{rel(d)}: name '{m.get('name')}' difere da pasta/entrada '{name}'")
        if not SEMVER.match(m.get("version", "")):
            err(f"{rel(d)}: versão inválida (use X.Y.Z)")
        versions[name] = m.get("version")
        if m.get("displayName", "").lower().startswith("nexos"):
            err("displayName com nome anterior")
    if len(set(versions.values())) > 1:
        err(f"Versões dos plugins divergem: {versions}")
    if market:
        entries = {p["name"]: p for p in market.get("plugins", [])}
        for name in PLUGINS:
            if name not in entries:
                err(f"Plugin '{name}' ausente do marketplace.json")
        for n, p in entries.items():
            src = p.get("source")
            if isinstance(src, str) and not (ROOT / src / ".claude-plugin" / "plugin.json").exists():
                err(f"source do marketplace não encontrado: {src}")
            if "version" in p:
                err(f"Entrada '{n}' declara version no marketplace; deixe só no plugin.json")
    v = versions.get("dinamize-copilot")
    cl = (ROOT / "CHANGELOG.md").read_text(encoding="utf-8")
    if v and not re.search(rf"^## \[?{re.escape(v)}\]?", cl, re.M):
        err(f"CHANGELOG.md sem entrada para a versão {v}")
    menu = PLUGINS["dinamize-copilot"] / "skills" / "dinamize-menu" / "SKILL.md"
    mm = re.search(r"Versão instalada do plugin Dinamize Copilot: \*\*([0-9.]+)\*\*", menu.read_text(encoding="utf-8"))
    if not mm or (v and mm.group(1) != v):
        err("Versão em skills/dinamize-menu/SKILL.md diferente do plugin.json")
    return v


def check_skills():
    for pname, d in PLUGINS.items():
        skills = sorted((d / "skills").glob("*/SKILL.md"))
        if not skills:
            err(f"{pname} sem skills")
        for s in skills:
            text = s.read_text(encoding="utf-8")
            fm = frontmatter(text)
            where = rel(s)
            if not fm:
                err(f"Frontmatter ausente: {where}"); continue
            name, desc = fm.get("name", ""), fm.get("description", "")
            if name != s.parent.name:
                err(f"{where}: name '{name}' difere da pasta")
            if not re.fullmatch(r"[a-z0-9-]{1,64}", name) or re.search(r"anthropic|claude", name):
                err(f"{where}: name inválido pelas regras oficiais")
            if not desc or len(desc) > 1024 or re.search(r"[<>]", desc):
                err(f"{where}: description vazia, > 1024 caracteres ou com < >")
            body_lines = text.count("\n")
            if body_lines > 500:
                err(f"{where}: {body_lines} linhas (> 500); mova detalhes para references/")
            if pname == "dinamize-copilot" and name not in SECTIONS_EXEMPT:
                heads = " ".join(re.findall(r"^#{1,4} (.+)$|^\*\*([^*]+):\*\*", text, re.M).__str__().lower().split())
                body = text.lower()
                for label, pat in SECTIONS.items():
                    if not re.search(pat, heads) and not re.search(rf"\*\*({pat})", body):
                        err(f"{where}: seção '{label}' ausente")


def refs_in(md: pathlib.Path):
    text = md.read_text(encoding="utf-8")
    for r in re.findall(r"\$\{CLAUDE_PLUGIN_ROOT\}/([\w./-]+)", text):
        yield "plugin", r.rstrip(".,)`")
    for r in re.findall(r"`((?:knowledge|skills|references)/[\w./-]+\.(?:md|json|html))`", text):
        yield "rel", r


def check_links():
    for d in PLUGINS.values():
        for md in files(d, {".md"}):
            for kind, r in refs_in(md):
                cands = [d / r, md.parent / r, d / "skills" / "dinamize-copilot" / r]
                if "*" in r or "<" in r:
                    continue
                if not any(c.exists() for c in cands):
                    err(f"Referência quebrada em {rel(md)}: {r}")
    # links markdown relativos nos documentos do repositório
    docs = [p for p in files(ROOT, {".md"}) if p.parts[len(ROOT.parts)] in ("docs", "security", "training", "evaluations", "distribution")
            or p.parent == ROOT]
    for md in docs:
        for target in re.findall(r"\]\(([^)#\s]+)(?:#[^)]*)?\)", md.read_text(encoding="utf-8")):
            if re.match(r"[a-z]+:", target):
                continue
            if not (md.parent / target).resolve().exists():
                err(f"Link quebrado em {rel(md)}: {target}")


def check_old_names_and_secrets():
    scope = files(ROOT / "plugins") + files(ROOT / "distribution") + [ROOT / "README.md"]
    for p in scope:
        text = p.read_text(encoding="utf-8", errors="ignore")
        if clientpkg.OLD_NAMES.search(text):
            err(f"Nome anterior do produto em arquivo distribuível: {rel(p)}")
    for p in files(ROOT):
        if "tests" in p.parts and p.name.startswith("test_"):
            continue
        if SECRET.search(p.read_text(encoding="utf-8", errors="ignore")):
            err(f"Possível segredo em {rel(p)}")


def check_duplicates():
    seen, paras = {}, {}
    for p in files(PLUGINS["dinamize-copilot"], {".md", ".html"}):
        text = p.read_text(encoding="utf-8")
        h = hashlib.sha256(text.encode()).hexdigest()
        if h in seen:
            err(f"Arquivos idênticos: {rel(p)} e {seen[h]}")
        seen[h] = rel(p)
        for para in re.split(r"\n\s*\n", text):
            para = " ".join(para.split())
            if len(para) >= 280 and not para.startswith(("|", "-", "#", "```")):
                paras.setdefault(hashlib.sha256(para.encode()).hexdigest(), []).append(rel(p))
    for locs in paras.values():
        if len(set(locs)) > 1:
            warn("Parágrafo repetido (possível duplicidade a consolidar) em: " + ", ".join(sorted(set(locs))))
    # marcadores de substituição precisam apontar a substituição
    for p in files(PLUGINS["dinamize-copilot"], {".md"}):
        for i, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
            if "[SUBSTITUÍDO" in line and not re.search(r"\[SUBSTITUÍDO( em \d\d/\d\d/\d{4}| por)", line):
                warn(f"{rel(p)}:{i}: [SUBSTITUÍDO] sem data ou indicação do que substitui")


def check_training():
    ids = set()
    for p in sorted((ROOT / "training" / "records").glob("*.md")):
        fm = frontmatter(p.read_text(encoding="utf-8"))
        if not fm:
            err(f"{rel(p)}: sem frontmatter"); continue
        for k in ("id", "data", "tipo", "status", "modulo", "funcionalidade", "confianca", "evidencia"):
            if not fm.get(k):
                err(f"{rel(p)}: campo '{k}' ausente")
        if fm.get("tipo") not in TIPOS: err(f"{rel(p)}: tipo inválido")
        if fm.get("status") not in STATUS: err(f"{rel(p)}: status inválido")
        if fm.get("evidencia") not in EVIDENCE: err(f"{rel(p)}: evidência inválida")
        if not p.name.startswith(fm.get("id", "?")): err(f"{rel(p)}: nome do arquivo deve começar com o id")
        if fm.get("id") in ids: err(f"{rel(p)}: id repetido")
        ids.add(fm.get("id"))
        if fm.get("tipo") == "hipotese" and fm.get("status") in ("validated", "incorporated"):
            err(f"{rel(p)}: hipótese não pode estar validated/incorporated sem mudar o tipo")
        if re.search(r"[\w.+-]+@[\w-]+\.[\w.]+", p.read_text(encoding="utf-8")):
            err(f"{rel(p)}: e-mail em registro de treinamento")


def check_evaluations():
    f = ROOT / "evaluations" / "cenarios.json"
    data = load(f)
    if not data:
        return
    skills = {s.parent.name for d in PLUGINS.values() for s in (d / "skills").glob("*/SKILL.md")}
    seen = set()
    for c in data["cenarios"]:
        for k in ("id", "categoria", "pedido", "skill_esperada", "deve", "nao_deve", "arquivos", "nivel_acao", "origem", "regressao"):
            if k not in c:
                err(f"cenarios.json {c.get('id')}: campo '{k}' ausente")
        if c["id"] in seen: err(f"cenarios.json: id repetido {c['id']}")
        seen.add(c["id"])
        if c["skill_esperada"] not in skills: err(f"cenarios.json {c['id']}: skill inexistente {c['skill_esperada']}")
        if c["origem"] not in ("simulado", "real"): err(f"cenarios.json {c['id']}: origem inválida")
        for a in c["arquivos"]:
            if not (PLUGINS["dinamize-copilot"] / a).exists():
                err(f"cenarios.json {c['id']}: arquivo inexistente {a}")


def check_orchestrator_routing():
    text = (PLUGINS["dinamize-copilot"] / "skills" / "dinamize-copilot" / "SKILL.md").read_text(encoding="utf-8")
    menu = (PLUGINS["dinamize-copilot"] / "skills" / "dinamize-menu" / "SKILL.md").read_text(encoding="utf-8")
    for s in (PLUGINS["dinamize-copilot"] / "skills").iterdir():
        if s.name in ("dinamize-copilot", "dinamize-menu"):
            continue
        if f"`{s.name}`" not in text: err(f"Orquestrador não roteia para {s.name}")
        if f"`{s.name}`" not in menu: err(f"Menu não lista {s.name}")


def check_client_package():
    files_ = clientpkg.build_files()
    for hit in clientpkg.forbidden_hits(files_):
        err(f"Pacote público: {hit}")
    for rel_, data in files_.items():
        if SECRET.search(data.decode("utf-8", "ignore")):
            err(f"Pacote público: possível segredo em {rel_}")
    if ".claude-plugin/plugin.json" not in files_:
        err("Pacote público sem .claude-plugin/plugin.json")


def run():
    errors.clear(); warnings.clear()
    check_manifests(); check_skills(); check_links(); check_old_names_and_secrets()
    check_duplicates(); check_training(); check_evaluations(); check_orchestrator_routing(); check_client_package()
    return list(errors), list(warnings)


if __name__ == "__main__":
    e, w = run()
    for x in w: print("AVISO:", x)
    for x in e: print("ERRO:", x)
    print(f"\n{len(e)} erro(s), {len(w)} aviso(s).")
    sys.exit(1 if e else 0)
