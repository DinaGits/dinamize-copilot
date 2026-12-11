# Dinamize Copilot

Base de conhecimento centralizada, skills de IA, playbooks operacionais e assistente de navegador para o ecossistema Dinamize.

O projeto transforma o Claude (na conta do próprio cliente) em um especialista operacional e estratégico da plataforma Dinamize, e oferece uma extensão do Chrome que orienta o usuário enquanto ele navega no painel.

> Repositório **privado**. Conteúdo proprietário da Dinamize. Ver [SECURITY.md](SECURITY.md) e [LICENSE](LICENSE).

## O que tem aqui

| Pasta | O que é | Distribuído ao cliente? |
|---|---|---|
| `.claude-plugin/marketplace.json` | Marketplace `dinamize` (formato oficial do Claude) | Sim, via marketplace |
| `plugins/dinamize/` | **Plugin Dinamize Copilot v0.2.0**: 9 skills, referências 00–13, `knowledge/`, `playbooks/`, `scenarios/`, `templates/`, `tests/`, `backlog/`. Fonte única do conhecimento | Sim (pacote do cliente exclui arquivos internos, ver `distribution/`) |
| `content/` | Biblioteca de comandos, mapa de telas e guias usados pela extensão (dados JSON, sem código) | Sim, embutido na extensão |
| `chrome-extension/` | Extensão própria **Dinamize Copilot** (Manifest V3, painel lateral) | Sim, após publicação autorizada |
| `security/` | Níveis de ação, confirmação, privacidade e permissões | Referência interna |
| `docs/` | Arquitetura, implantação, manutenção, atualização de conhecimento, limitações, roadmap e inventário | Interno |
| `scripts/` | Validação e geração dos pacotes | Interno |
| `tests/` | Testes automáticos de manifestos, conteúdo e extensão | Interno |

## Instalação rápida

**Clientes (sem GitHub):** página de instalação do canal público, `https://dinagits.github.io/dinamize-copilot-dist/` (ativa após a publicação autorizada). Guia: `distribution/installation/README.md`.

- **Claude (Cowork/Desktop):** Personalizar → Plugins → Adicionar marketplace → `DinaGits/dinamize-copilot-dist` → instalar "Dinamize Copilot". Ou Enviar plugin com o zip do cliente.
- **Organizações Team/Enterprise:** o administrador sincroniza o marketplace ou envia o zip em Configurações da organização → Plugins.
- **Claude Code:** `/plugin marketplace add DinaGits/dinamize-copilot-dist` e `/plugin install dinamize-copilot-cliente@dinamize`.
- **Extensão do Chrome:** zip na página de instalação (Carregar sem compactação) até a publicação na Chrome Web Store.

Equipe interna (repositório privado): `/plugin marketplace add DinaGits/dinamize-copilot`. Detalhes: `docs/distribution.md`, `docs/compatibility.md`, `docs/deployment.md`.

## Como usar

No painel Cowork do Claude in Chrome, digite **Copilot** ou descreva sua tarefa em linguagem natural. Para operar a plataforma, a extensão **Claude in Chrome** precisa estar conectada e a sessão da Dinamize logada. Na extensão Dinamize Copilot, abra o painel lateral no painel da Dinamize para ver sugestões da tela atual, a biblioteca de comandos e os guias.

## Desenvolvimento

```
python3 scripts/validate.py        # valida manifestos, conteúdo e links internos
python3 scripts/build_content.py   # gera chrome-extension/data/*.json a partir de content/
python3 scripts/build_dist.py      # gera dist/ (zips do plugin e da extensão)
npm test                             # testes da extensão e do canal
python3 scripts/build_channel.py --out ../dinamize-copilot-dist --key <chave.pem>   # canal público assinado
python3 -m pip install -r tests/e2e/requirements.txt
python3 -m playwright install --no-shell chromium
python3 tests/e2e/run_extension_e2e.py   # E2E simulado com assinatura efêmera
```

Fluxo de contribuição: [CONTRIBUTING.md](CONTRIBUTING.md). Atualização de conhecimento: [docs/knowledge-update.md](docs/knowledge-update.md).

## Estado

A integração em avaliação está descrita em [Claude no Dinamize Copilot](docs/claude-integration.md). A base v0.2.0 está no PR #1. Consulte o [estado técnico](docs/project-status.md) para resultados e pendências do piloto comercial.
