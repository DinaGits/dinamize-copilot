#!/usr/bin/env python3
"""Validações do repositório (rodadas no CI e antes de cada PR)."""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
PLUGIN = ROOT / "plugins" / "dinamize"
errors, warnings = [], []

def load(p):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception as e:  # noqa: BLE001
        errors.append(f"JSON inválido: {p.relative_to(ROOT)} ({e})"); return None

# 1. Manifestos e versões alinhadas
plugin = load(PLUGIN / ".claude-plugin" / "plugin.json")
market = load(ROOT / ".claude-plugin" / "marketplace.json")
ext = load(ROOT / "chrome-extension" / "manifest.json")
if plugin and ext and plugin["version"] != ext["version"]:
    errors.append(f"Versões divergentes: plugin {plugin['version']} x extensão {ext['version']}")
if market and plugin:
    names = [p["name"] for p in market["plugins"]]
    if plugin["name"] not in names:
        errors.append("plugin.json name não está no marketplace.json")
    for p in market["plugins"]:
        src = p["source"]
        if isinstance(src, str) and not (ROOT / src).joinpath(".claude-plugin", "plugin.json").exists():
            errors.append(f"source do marketplace não encontrado: {src}")
if ext:
    if ext.get("manifest_version") != 3: errors.append("Extensão precisa ser Manifest V3")
    hosts = ext.get("host_permissions", [])
    if any(h in ("<all_urls>", "*://*/*") for h in hosts): errors.append("host_permissions amplo demais")
    for perm in ("tabs", "cookies", "webRequest", "history", "debugger"):
        if perm in ext.get("permissions", []): errors.append(f"Permissão não aprovada: {perm}")

# 2. Skills: frontmatter com name e description
for skill in sorted((PLUGIN / "skills").glob("*/SKILL.md")):
    head = skill.read_text(encoding="utf-8").split("---")
    if len(head) < 3 or "name:" not in head[1] or "description:" not in head[1]:
        errors.append(f"Frontmatter incompleto: {skill.relative_to(ROOT)}")

# 3. Referências ${CLAUDE_PLUGIN_ROOT}/... apontam para arquivos existentes
for md in PLUGIN.rglob("*.md"):
    for ref in re.findall(r"\$\{CLAUDE_PLUGIN_ROOT\}/([\w./-]+)", md.read_text(encoding="utf-8")):
        ref = ref.rstrip(".,)`")
        if not (PLUGIN / ref).exists():
            errors.append(f"Referência quebrada em {md.relative_to(ROOT)}: {ref}")

# 4. Conteúdo da extensão: ids, categorias, níveis, rotas e guias coerentes
routes, commands, guides = (load(ROOT / "content" / f) for f in ("routes.json", "commands.json", "guides.json"))
if routes and commands and guides:
    cmd_ids = {c["id"] for c in commands["commands"]}
    screen_ids = {s["id"] for s in routes["screens"]} | {"*"}
    guide_ids = {g["id"] for g in guides["guides"]}
    skills = {p.parent.name for p in (PLUGIN / "skills").glob("*/SKILL.md")}
    required = ["id","nome","categoria","descricao","objetivo","prompt","skills","prerequisitos","nivel","confirmacao","contexto","evidencia"]
    for c in commands["commands"]:
        missing = [k for k in required if k not in c]
        if missing: errors.append(f"Comando {c.get('id')} sem campos {missing}")
        if c.get("categoria") not in commands["categories"]: errors.append(f"Categoria inválida em {c['id']}")
        if c.get("nivel") not in (1, 2, 3, 4): errors.append(f"Nível inválido em {c['id']}")
        for s in c.get("skills", []):
            if s not in skills: errors.append(f"Skill inexistente em {c['id']}: {s}")
        for ctx in c.get("contexto", []):
            if ctx not in screen_ids: errors.append(f"Contexto inexistente em {c['id']}: {ctx}")
        if c.get("nivel", 0) >= 4 and not str(c.get("confirmacao", "")).startswith("Sim"):
            errors.append(f"Comando nível 4 sem confirmação: {c['id']}")
    for s in routes["screens"]:
        try: re.compile(s["match"]["hashPattern"])
        except re.error: errors.append(f"Regex inválida na tela {s['id']}")
        for sid in s["suggestions"]:
            if sid not in cmd_ids: errors.append(f"Sugestão inexistente na tela {s['id']}: {sid}")
        for gid in s["guides"]:
            if gid not in guide_ids: errors.append(f"Guia inexistente na tela {s['id']}: {gid}")
    for g in guides["guides"]:
        if not (ROOT / g["fonte"]).exists(): errors.append(f"Fonte do guia {g['id']} não existe: {g['fonte']}")

# 5. Dados embutidos na extensão iguais ao content/ (rodar build_content.py)
for f in ("routes.json", "commands.json", "guides.json"):
    a, b = ROOT / "content" / f, ROOT / "chrome-extension" / "data" / f
    if not b.exists() or a.read_bytes() != b.read_bytes():
        errors.append(f"chrome-extension/data/{f} desatualizado: rode scripts/build_content.py")

# 6. Varredura de segredos e dados pessoais no conteúdo distribuível
exclude = {l.strip() for l in (ROOT / "distribution" / "exclude-cliente.txt").read_text().splitlines() if l.strip() and not l.startswith("#")}
secret_re = re.compile(r"(ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-ant-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)")
email_re = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
allowed_emails = {"noreply@anthropic.com"}
scan = [p for p in PLUGIN.rglob("*") if p.is_file() and str(p.relative_to(PLUGIN)) not in exclude and p.suffix in (".md", ".json", ".html", ".txt")]
scan += [p for p in (ROOT / "content").glob("*.json")] + [p for p in (ROOT / "chrome-extension").rglob("*") if p.suffix in (".js", ".json", ".html")]
for p in scan:
    text = p.read_text(encoding="utf-8", errors="ignore")
    if secret_re.search(text): errors.append(f"Possível segredo em {p.relative_to(ROOT)}")
    for e in set(email_re.findall(text)) - allowed_emails:
        if not e.endswith(("@exemplo.com.br", "@example.com")): warnings.append(f"E-mail em conteúdo distribuível: {p.relative_to(ROOT)}: {e}")

# 7. Pacote do cliente: nenhum termo interno (nome de cliente, conta de teste, pessoas) após a sanitização
sys.path.insert(0, str(ROOT / "scripts"))
import clientpkg  # noqa: E402
for hit in clientpkg.forbidden_hits(clientpkg.build_files()):
    errors.append(f"Termo interno no pacote do cliente: {hit}")

# 8. Versão declarada na skill de entrada (usada no aviso de atualização) = plugin.json
entry = (PLUGIN / "skills" / "dinamize-nexos-jr" / "SKILL.md").read_text(encoding="utf-8")
m = re.search(r"Versão instalada do plugin Dinamize Copilot: \*\*([0-9.]+)\*\*", entry)
if not m or (plugin and m.group(1) != plugin["version"]):
    errors.append("Versão em skills/dinamize-nexos-jr/SKILL.md diferente do plugin.json")

for w in warnings: print("AVISO:", w)
for e in errors: print("ERRO:", e)
print(f"\n{len(errors)} erro(s), {len(warnings)} aviso(s).")
sys.exit(1 if errors else 0)
