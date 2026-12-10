# Extensão Dinamize Copilot (Chrome, Manifest V3)

Guia contextual da plataforma Dinamize no painel lateral do Chrome.

- **Esta tela**: identifica produto, módulo e tela pela URL (`panel.dinamize.com/#!/…`, `studio.dinamize.com.br`), mostra alertas, boas práticas, botões que podem ser destacados e comandos sugeridos.
- **Comandos**: biblioteca por categoria com nome, descrição, objetivo, prompt, skills, pré-requisitos, nível de risco (1–4) e confirmação. "Copiar e abrir o Claude" leva o prompt pronto ao Claude do cliente.
- **Guias**: passo a passo e checklists persistentes.
- **Configurar**: preparação do ambiente, versão do conteúdo, privacidade.

## Desenvolvimento
```
python3 ../scripts/build_content.py   # copia ../content/*.json para data/
npm test                              # na raiz do repositório
```
Carregar: `chrome://extensions` → Modo do desenvolvedor → Carregar sem compactação → esta pasta.

## Regras
- Todo código fica no pacote; nada de `eval`, scripts remotos ou `innerHTML` com dados.
- Novas permissões exigem revisão (ver `../security/permissions.md`).
- Conteúdo (rotas, comandos, guias) é editado em `../content/`, nunca em `data/`.

## Teste de carregamento (10/12/2026)
Carregada no Google Chrome (headless) com uma página simulada em `panel.dinamize.com/#!/mkt/send/workflow/new/<id>`: tela reconhecida ("Automação · Novo fluxo"), alertas e sugestões exibidos, destaque de "Pausar automação" aplicado, comando nível 4 com aviso, checklist persistido, contexto vazio fora da Dinamize, sem erros de console. Capturas em `../docs/images/`. Ainda não testada no painel real (ver `../docs/maintenance.md`).
