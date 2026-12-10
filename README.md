# Dinamize Copilot

Base de conhecimento centralizada, skills de IA, playbooks operacionais e assistente de navegador para o ecossistema Dinamize.

O projeto transforma o Claude (na conta do próprio cliente) em um especialista operacional e estratégico da plataforma Dinamize, e oferece uma extensão do Chrome que orienta o usuário enquanto ele navega no painel.

> Repositório **privado**. Conteúdo proprietário da Dinamize. Ver [SECURITY.md](SECURITY.md) e [LICENSE](LICENSE).

## O que tem aqui

| Pasta | O que é | Distribuído ao cliente? |
|---|---|---|
| `.claude-plugin/marketplace.json` | Marketplace `dinamize` (formato oficial do Claude) | Sim, via marketplace |
| `plugins/dinamize/` | **Plugin Dinamize Copilot v0.1.0**: 9 skills, referências 00–13, `knowledge/`, `playbooks/`, `scenarios/`, `templates/`, `tests/`, `backlog/`. Fonte única do conhecimento | Sim (pacote do cliente exclui arquivos internos, ver `distribution/`) |
| `content/` | Biblioteca de comandos, mapa de telas e guias usados pela extensão (dados JSON, sem código) | Sim, embutido na extensão |
| `chrome-extension/` | Extensão própria **Dinamize Copilot** (Manifest V3, painel lateral) | Sim, após publicação autorizada |
| `security/` | Níveis de ação, confirmação, privacidade e permissões | Referência interna |
| `docs/` | Arquitetura, implantação, manutenção, atualização de conhecimento, limitações, roadmap e inventário | Interno |
| `scripts/` | Validação e geração dos pacotes | Interno |
| `tests/` | Testes automáticos de manifestos, conteúdo e extensão | Interno |

## Instalação rápida

**Claude (web, desktop e Cowork) — usuário individual:** baixe `dinamize-copilot-cliente-v0.1.0.zip` da página de Releases e envie em **Personalizar → Plugins → Adicionar → Enviar plugin**.

**Organizações Team/Enterprise:** o administrador sincroniza este repositório em **Configurações da organização → Plugins** (GitHub) ou envia o zip manualmente.

**Claude Code:**
```
/plugin marketplace add DinaGits/dinamize-copilot
/plugin install dinamize-copilot@dinamize
```
(repositório privado: o usuário precisa ter acesso de leitura via git).

**Extensão do Chrome:** `chrome://extensions` → Modo do desenvolvedor → **Carregar sem compactação** → pasta `chrome-extension/` (enquanto não houver publicação na Chrome Web Store).

Detalhes por ambiente e por plano: [docs/deployment.md](docs/deployment.md).

## Como usar

No Claude, diga **"Nexos"** ou **"abrir menu Dinamize"**. Para operar a plataforma, a extensão **Claude in Chrome** precisa estar conectada e a sessão da Dinamize logada. Na extensão Dinamize Copilot, abra o painel lateral no painel da Dinamize para ver sugestões da tela atual, a biblioteca de comandos e os guias.

## Desenvolvimento

```
python3 scripts/validate.py        # valida manifestos, conteúdo e links internos
python3 scripts/build_content.py   # gera chrome-extension/data/*.json a partir de content/
python3 scripts/build_dist.py      # gera dist/ (zips do plugin e da extensão)
npm test                             # testes da extensão
```

Fluxo de contribuição: [CONTRIBUTING.md](CONTRIBUTING.md). Atualização de conhecimento: [docs/knowledge-update.md](docs/knowledge-update.md).

## Estado

v0.1.0 — primeira versão distribuível, derivada do build interno Nexos.jr 0.3.11 (treinado em conta de teste em 10/12/2026). A operação ainda **não foi homologada em conta real de cliente**; limitações em [docs/technical-limitations.md](docs/technical-limitations.md).
