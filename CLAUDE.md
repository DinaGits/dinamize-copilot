# CLAUDE.md — sessões de treinamento deste repositório

Ambiente interno de treinamento do **Dinamize Copilot**. Siga `docs/continuous-learning.md` e use a skill `dinamize-treinamento` (plugin `dinamize-copilot-treinamento`).

## Antes de escrever
1. Leia `plugins/dinamize-copilot/KNOWLEDGE_INDEX.md` e `CAPABILITIES.md`; carregue só o arquivo do tema.
2. `grep -ri "<tema>" plugins/dinamize-copilot training/records` antes de criar arquivo. Acrescente ao existente.
3. Leia `security/execution-policy.md` antes de operar a Dinamize.

## Regras invariáveis
- **Não apague** conhecimento, skill ou documento: `[SUBSTITUÍDO por …]` ou `[DESATUALIZADO em DD/MM/AAAA]`.
- Todo fato novo: código de evidência (`VP`, `DO`, `PV`, `IN`, `ND`, `PE`) e data. Não invente resultado de teste.
- Nunca registre credenciais, tokens, cookies, e-mails, dados de contatos ou clientes reais.
- Testes na Dinamize: conta de teste, site `scriptlari.dinamizeweb.com.br`, cupons fictícios, prefixo `TREINAMENTO_`.
- Termo interno novo (cliente, conta, pessoa) → `distribution/sanitize-cliente.json` (substituição e `proibidos`).
- Versão nova: `plugin.json` dos dois plugins, linha "Versão instalada" em `skills/dinamize-menu/SKILL.md`, `CHANGELOG.md`.

## Onde registrar
| Descoberta | Destino |
|---|---|
| Aprendizado (qualquer tipo) | `training/records/` (modelo `training/TEMPLATE.md`) |
| Tela, rota, botão | `knowledge/produto/navegacao.md` e `mapa-de-telas.md` |
| Erro ou limitação | `knowledge/troubleshooting/erros-e-limitacoes.md` |
| Procedimento validado | `knowledge/procedimentos/` + linha em `training/TRAINING_LOG.md` |
| Estratégia, playbook | `knowledge/estrategias/` ou `knowledge/playbooks/` |
| Nova competência | `CAPABILITIES.md` |
| Lacuna | `training/backlog.md` |

## Entrega
Branch `knowledge/<tema>`, `python3 scripts/validate.py`, PR com o modelo, `CHANGELOG.md`. Nunca push em `main`; só o mantenedor faz merge e publica.
