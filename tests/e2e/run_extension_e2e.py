#!/usr/bin/env python3
"""E2E com Dinamize, Claude e canal simulados."""
import asyncio
import json
import re
import os
import pathlib
import tempfile


from playwright.async_api import async_playwright, expect

from prepare_channels import prepare

OUT = pathlib.Path(os.environ.get("DZ_E2E_OUTPUT", "test-results/extension"))
OUT.mkdir(parents=True, exist_ok=True)
MOCK = """<!doctype html><html><head><meta charset="utf-8"><title>Dinamize Marketing</title></head><body>
<h1>Tela</h1><button>Adicionar novo gatilho</button><button>Pausar automação</button><button>Salvar automação</button><button>Salvar filtro</button>
<p>joao@cliente.com</p></body></html>"""
results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail)); print(("OK  " if ok else "FALHA ") + name, detail)

ROUTES = [
 ("#!/mkt/dash", "Dashboard"), ("#!/mkt/contact/segmentation/", "Segmentações da lista"), ("#!/mkt/contact/segmentation-new/", "Nova segmentação"),
 ("#!/mkt/contact/import/", "Importar contatos"), ("#!/mkt/send/?t=email", "Envios de e-mail"), ("#!/mkt/send/models-new", "Novo modelo de e-mail"),
 ("#!/mkt/send/workflow/new/61", "Novo fluxo"), ("#!/mkt/send/workflow/new", "Novo fluxo"), ("#/mkt/send/workflow/new", "Novo fluxo"), ("mkt/send/workflow/new", "Novo fluxo"), ("#!/mkt/send/workflow/", "Fluxos de automação"), ("#!/mkt/send/landing-page", "Landing pages"),
 ("#!/mkt/report/consolidated", "Relatório consolidado"), ("#!/mkt/report/send/123", "Relatório do envio"), ("#!/mkt/config", "Configurações"), ("#!/mkt/algo-novo", "Painel Dinamize Marketing"),
]

async def main(workdir):
    extension, channel, tampered, current, new_content, new_plugin = prepare(workdir)
    channel_dir = channel
    async with async_playwright() as p:
        ctx = await p.chromium.launch_persistent_context(
            str(workdir / "profile"),
            channel="chromium", headless=True,
            args=[f"--disable-extensions-except={extension}", f"--load-extension={extension}"],
        )
        requests = []
        ctx.on("request", lambda r: requests.append(r.url))
        await ctx.route("https://panel.dinamize.com/**", lambda r: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=MOCK))
        async def chan(route):
            rel = route.request.url.split("/dinamize-copilot-dist/")[1] or "index.html"
            f = channel_dir / rel
            if not f.exists(): return await route.fulfill(status=404, body="nf")
            await route.fulfill(status=200, body=f.read_bytes(), headers={"access-control-allow-origin": "*", "content-type": "application/json"})
        await ctx.route("https://dinagits.github.io/**", chan)
        sw = ctx.service_workers[0] if ctx.service_workers else await ctx.wait_for_event("serviceworker", timeout=15000)
        ext_id = sw.url.split("/")[2]
        await asyncio.sleep(1.5)
        welcome = [pg for pg in ctx.pages if "onboarding/welcome.html" in pg.url]
        check("boas-vindas abre na instalação", welcome)
        if welcome:
            w = welcome[0]; await w.set_viewport_size({"width": 900, "height": 1100}); await w.wait_for_timeout(400)
            check("boas-vindas mostra marketplace", "DinaGits/dinamize-copilot-dist" in await w.inner_text("#market"))
            await w.screenshot(path=str(OUT / "boas-vindas.png"), full_page=True)
        errors = []
        a = await ctx.new_page()
        b = await ctx.new_page(); await b.set_viewport_size({"width": 400, "height": 900})
        for pg, tag in ((a, "A"), (b, "B")):
            pg.on("console", lambda m, t=tag: errors.append((t, m.text)) if m.type == "error" else None)
            pg.on("pageerror", lambda e, t=tag: errors.append((t, str(e))))
        await b.goto(f"chrome-extension://{ext_id}/sidepanel/sidepanel.html"); await b.wait_for_timeout(2500)
        info = await sw.evaluate("chrome.storage.local.get(['channelInfo','contentCache'])")
        check(f"verificação automática baixou conteúdo {new_content} assinado", info.get("contentCache", {}).get("active", {}).get("version") == new_content)
        await b.reload(); await b.wait_for_timeout(1200)
        # Navegação real entre abas e rotas sem injetar mensagens de contexto.
        await a.bring_to_front()
        chip = b.locator("#ctx-chip")
        for route, label in ROUTES:
            await a.goto("https://panel.dinamize.com/" + route)
            if label:
                await expect(chip).to_contain_text(label)
            else:
                await expect(chip).not_to_have_text("Fora da Dinamize")
            check(f"tela reconhecida {route}", True, await chip.inner_text())
        await a.evaluate("history.pushState({}, '', '/mkt/send/workflow/new?origem=piloto')")
        await expect(chip).to_contain_text("Novo fluxo")
        check("SPA com pushState atualiza contexto", True)
        other = await b.evaluate("chrome.windows.create({url:'about:blank', focused:true})")
        await expect(chip).to_contain_text("Novo fluxo")
        check("painel mantém contexto da própria janela", True)
        await b.evaluate("(id) => chrome.windows.remove(id)", other["id"])
        await a.bring_to_front()
        inicio = await b.inner_text("#tab-inicio")
        check(f"aviso de nova versão do plugin ({new_plugin})", f"Nova versão do plugin no Claude: {new_plugin}" in inicio)
        await b.screenshot(path=str(OUT / "esta-tela-aviso.png"))
        await b.click("text=Já atualizei"); await b.wait_for_timeout(300)
        check("'Já atualizei' some com o aviso", "Nova versão do plugin" not in await b.inner_text("#tab-inicio"))
        await b.click("#tab-inicio .card.cmd >> nth=0")
        detail = await b.inner_text("#sheet-content")
        check("Orientação usa o painel oficial", "converse no claude in chrome" in detail.lower())
        check("Sugestão sem prompt ou metadados operacionais", not await b.locator("#sheet-content textarea").count()
              and "Skills" not in detail and "joao@cliente.com" not in detail)
        check("Contexto visível sem null", "null" not in (await chip.inner_text()).lower())
        await b.click("#sheet-close")
        await b.click("button[data-tab=comandos]")
        await b.fill("#busca", "Explicar esta tela")
        await b.click("#lista-comandos .card.cmd")
        check("Detalhe sem texto nulo quando não exige aprovação", "null" not in (await b.inner_text("#sheet-content")).lower())
        await b.screenshot(path=str(OUT / "comando.png"))
        await b.click("#sheet-content >> text=Configurar o Claude")
        check("Sugestão oferece atalho para configuração", await b.locator("#tab-config").is_visible())
        check("Configurar sem texto nulo", not re.search(r"\b(?:null)+\b", await b.inner_text("#tab-config")))
        # Comandos e guias
        await b.click("button[data-tab=comandos]"); await b.fill("#busca", f"atualizado {new_content}"); await b.wait_for_timeout(200)
        check("conteúdo novo aparece na biblioteca", f"atualizado {new_content}" in await b.inner_text("#lista-comandos"))
        await b.fill("#busca", ""); await b.click("button[data-tab=guias]"); await b.wait_for_timeout(200)
        n_guias = await b.locator("#tab-guias .card").count(); check("guias carregados", n_guias >= 10, str(n_guias))
        # Rollback
        await b.click("button[data-tab=config]"); await b.wait_for_timeout(300)
        await b.screenshot(path=str(OUT / "config.png"), full_page=True)
        await b.click("text=Voltar versão anterior"); await b.wait_for_timeout(500)
        check(f"rollback volta ao conteúdo embutido {current}", f"conteúdo {current} (embutido)" in await b.inner_text("#tab-config"))
        # Canal adulterado
        channel_dir = tampered
        await b.click("text=Verificar agora"); await b.wait_for_timeout(800)
        t = await b.inner_text("#toast"); check("canal adulterado é recusado", "Assinatura" in t, t)
        channel_dir = workdir / "missing"
        await b.click("text=Verificar agora"); await b.wait_for_timeout(800)
        t = await b.inner_text("#toast"); check("canal fora do ar não quebra", "indisponível" in t, t)
        # Fora da Dinamize
        c = await ctx.new_page(); await c.goto("about:blank"); await c.bring_to_front(); await c.wait_for_timeout(500)
        await expect(chip).to_have_text(re.compile("Fora da Dinamize|Contexto indisponível"))
        await a.bring_to_front()
        await expect(chip).to_contain_text("Novo fluxo")
        check("troca de abas atualiza e restaura contexto", True)
        await b.evaluate("""() => {
            const query = chrome.tabs.query.bind(chrome.tabs);
            chrome.tabs.query = async (...args) => (await query(...args)).map(({ url, ...tab }) => tab);
        }""")
        await a.evaluate("location.hash = '#!/mkt/send/workflow/new/61'")
        await expect(chip).to_contain_text("Novo fluxo")
        await a.evaluate("location.hash = '#!/mkt/dash'")
        await expect(chip).to_contain_text("Dashboard")
        check("script autorizado recupera contexto quando a URL falta no objeto Tab", True)
        hosts = sorted({u.split("/")[2] for u in requests if u.startswith("http")})
        check("rede: só hosts esperados", set(hosts) <= {"panel.dinamize.com", "dinagits.github.io"}, ",".join(hosts))
        check("sem erros de console", not [e for e in errors if "404" not in e[1] and "Failed to load" not in e[1]], str(errors)[:300])
        await ctx.close()
    fails = [r for r in results if not r[1]]
    print(f"\n{len(results)-len(fails)}/{len(results)} verificações OK")
    json.dump([{"teste": n, "ok": o, "detalhe": d} for n, o, d in results], open(OUT / "resultado.json", "w"), ensure_ascii=False, indent=1)
    return bool(fails)


with tempfile.TemporaryDirectory(prefix="dinamize-e2e-") as workdir:
    raise SystemExit(asyncio.run(main(pathlib.Path(workdir))))
