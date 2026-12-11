# Arquitetura

```mermaid
flowchart LR
  subgraph Repo["GitHub (privado) — fonte única"]
    P["plugins/dinamize\nskills + knowledge + playbooks"]
    C["content/\nrotas, comandos, guias (JSON)"]
    S["security/ docs/"]
  end
  P -->|build_dist.py| ZC["zip cliente"]
  P -->|build_dist.py| ZI["zip interno"]
  C -->|build_content.py| E["chrome-extension/data\n+ manifesto SHA-256"]
  ZC --> CL["Claude do cliente\n(chat, Cowork, Chrome)"]
  E --> X["Extensão Dinamize Copilot\n(painel lateral)"]
  X -->|reconhece a URL da aba ativa| D["panel.dinamize.com\nstudio.dinamize.com.br"]
  CL -->|Claude in Chrome| D
```

## Princípios
1. **Uma fonte de conhecimento**: `plugins/dinamize/`. As skills referenciam arquivos via `${CLAUDE_PLUGIN_ROOT}`, por isso `knowledge/`, `playbooks/` etc. ficam **dentro** do plugin e não na raiz do repositório. O pacote é autocontido.
2. **Dados separados de código**: a extensão carrega só JSON de `content/`; todo JavaScript fica no pacote (regra do Manifest V3 sobre código remoto).
3. **Custo zero de IA para a Dinamize**: o processamento acontece na conta Claude do cliente. A extensão não chama API nenhuma.
4. **Interno x cliente**: o mesmo plugin gera dois pacotes; arquivos com nomes de clientes ou histórico interno ficam fora do pacote do cliente (`distribution/exclude-cliente.txt`).
5. **Infra mínima**: sem servidor. GitHub (repo, Actions, Releases) é toda a infraestrutura da v0.1.0.

O canal de distribuição publica os artefatos para clientes após autorização. A extensão usa o canal para dados e avisos de versão. O navegador gerencia a instalação do código. A conversa acontece no painel oficial do Claude. A extensão Dinamize é opcional e usa o contexto local para sugerir guias. Veja a [integração recomendada](claude-integration.md).

## Como a estrutura de referência foi adaptada
| Proposta inicial | Implementado | Motivo |
|---|---|---|
| `knowledge/`, `playbooks/`, `navigation/`, `api/`, `workflows/` na raiz | Dentro de `plugins/dinamize/` (`knowledge/navegacao.md`, `references/10-integracoes-api-conceitos.md`, `playbooks/`) | Skills precisam dos arquivos dentro do plugin; duplicar criaria duas verdades |
| `workflows/validated|experimental|deprecated` | Códigos de evidência por trecho (VP, DO, PV, IN, ND, PE) + marcadores `[DESATUALIZADO]` | A validação varia dentro do mesmo procedimento |
| `prompts/` | `content/commands.json` (prompt + metadados por comando) | Um registro por comando com risco, skills e confirmação |
| `plugins/dinamize/agents/`, `commands/` | Não criados | O plugin original não tem subagentes nem comandos; skills cobrem tudo e funcionam em chat, Cowork e Chrome (subagentes só no Cowork) |
| `chrome-extension/` | Igual, + `data/` gerado e `_locales/` | — |
| `tests/` | `tests/extension/` (Node) + `scripts/validate.py` + `plugins/dinamize/tests/casos-de-teste.md` (cenários do agente) | — |
| `distribution/releases/` | GitHub Releases (zips gerados pelo CI) | Não versionar binários |

## Extensão — componentes
| Arquivo | Papel |
|---|---|
| `manifest.json` | MV3, `sidePanel`, `storage`, `clipboardWrite`, hosts só da Dinamize |
| `background/service-worker.js` | Registra o painel lateral e as boas-vindas |
| `content/context.js` | Avisa mudança de rota da SPA (`#!/…`) e destaca botões por texto, sem clicar |
| `services/context-matcher.js` | URL → tela; sugestões e guias da tela; remove ids da rota |
| `services/prompt-builder.js` | Monta o prompt com plugin, skill, tela e regra de aprovação por nível |
| `services/content-store.js` | Conteúdo embutido + atualização opcional de JSON com assinatura ECDSA P-256, SHA-256 e rollback |
| `sidepanel/` | Contexto da aba ativa na própria janela, sugestões, guias e configuração |
