# Matriz de compatibilidade com os ambientes Claude

Atualizado em 11/12/2026. Evidência: **DO** = documentação oficial; **VP** = verificado na prática nesta data; **PE** = pendente de verificação.

## Onde o plugin roda

| Ambiente | Plugin Dinamize Copilot | Opera a Dinamize no navegador | Como instala/atualiza | Evidência |
|---|---|---|---|---|
| Claude Desktop / Cowork (Pro, Max, Team, Enterprise) | Sim | Sim, com o conector Claude in Chrome | Adicionar marketplace `DinaGits/dinamize-copilot-dist` (Atualizar no marketplace) ou Enviar plugin (zip) | DO |
| Claude in Chrome (painel Cowork) | Skills e plugins da conta | Sim, na aba autorizada | Instalar na mesma organização Claude | DO; PE para este candidato em conta piloto |
| claude.ai Chat (web) | Componentes disponíveis conforme a superfície e a organização | Para operação, usar o painel Cowork ou o conector Claude in Chrome no Cowork | Instalar na área Plugins da conta | DO |
| Claude Code (CLI) | Sim | Só com ferramentas de navegador próprias | `/plugin marketplace add DinaGits/dinamize-copilot-dist` | DO; validado com `claude plugin validate` (VP) |
| Organização Team/Enterprise | Sim, o admin pode tornar obrigatório | Sim | Admin: sincronização GitHub ou zip | DO |
| Plano Free | Diretório de plugins disponível segundo a Anthropic | Confirmar elegibilidade para Claude in Chrome antes do piloto | — | DO |

## Conversa e execução na conta Claude

| Superfície | Contexto | O que exige do usuário | Evidência |
|---|---|---|---|
| Painel Cowork no Claude in Chrome | Usa a aba Dinamize atual e a conversa da conta Claude | Habilitar o painel oficial e instalar o plugin na mesma organização | DO; homologação real pendente |
| Cowork com Claude in Chrome conectado | Conversa no Cowork com acesso autorizado à aba | Habilitar a integração antes de iniciar a tarefa | DO; homologação real pendente |

Consulte a [análise de integração](claude-integration.md).

Resultado: todo processamento de IA ocorre na conta Claude do cliente; a Dinamize não paga IA.

## Navegadores e plataformas da extensão
- Chrome 116 ou superior (painel lateral). Edge e outros Chromium com painel lateral: provável, PE.
- Telas reconhecidas: Dinamize Marketing (`panel.dinamize.com`, 25 telas mapeadas + genérica) e Dinamize Studio (`studio.dinamize.com.br`, genérica).
