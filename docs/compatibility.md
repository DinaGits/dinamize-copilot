# Matriz de compatibilidade com os ambientes Claude

Atualizado em 11/12/2026. Evidência: **DO** = documentação oficial; **VP** = verificado na prática nesta data; **PE** = pendente de verificação.

## Onde o plugin roda

| Ambiente | Plugin Dinamize Copilot | Opera a Dinamize no navegador | Como instala/atualiza | Evidência |
|---|---|---|---|---|
| Claude Desktop / Cowork (Pro, Max, Team, Enterprise) | Sim | Sim, com o conector Claude in Chrome | Adicionar marketplace `DinaGits/dinamize-copilot-dist` (Atualizar no marketplace) ou Enviar plugin (zip) | DO |
| Claude in Chrome (painel lateral) | Sim, as skills do plugin da conta aparecem na sessão | Sim, é o ambiente principal de execução | Plugin instalado na conta (sincroniza) | VP (sessão de 11/12/2026 com skills do plugin disponíveis no painel); PE em conta de cliente |
| claude.ai Chat (web) | A documentação do Cowork diz que plugins não são usados no Chat | Não clica na Dinamize; planeja e orienta | Alternativa: enviar as skills individuais em Personalizar → Skills | DO; PE |
| Claude Code (CLI) | Sim | Só com ferramentas de navegador próprias | `/plugin marketplace add DinaGits/dinamize-copilot-dist` | DO; validado com `claude plugin validate` (VP) |
| Organização Team/Enterprise | Sim, o admin pode tornar obrigatório | Sim | Admin: sincronização GitHub ou zip | DO |
| Plano Free | Plugins e Claude in Chrome não estão disponíveis | Não | — | DO |

## Integração extensão Dinamize Copilot → Claude (conta do próprio cliente)

| Mecanismo | Automático? | O que exige do usuário | Evidência |
|---|---|---|---|
| **Abrir no Claude (nova aba)**: `https://claude.ai/new?q=<pedido>` | Abre o Claude com o pedido **preenchido** | Revisar e clicar em Enviar. O Claude mostra um aviso para conferir o texto. Limite de ~14 mil caracteres; acima disso a extensão copia o pedido | VP em 11/12/2026 (prefill sem envio automático) |
| **Usar no Claude in Chrome**: copiar o pedido | Copia o pedido com contexto da tela, skill, nível de risco e versão mínima do plugin | Abrir o painel do Claude in Chrome e colar (Ctrl+V) | VP (cópia); não existe API oficial para outra extensão abrir o painel do Claude in Chrome ou enviar mensagem |
| Link do Claude Desktop `claude://claude.ai/new?q=` | Abre o app com o pedido preenchido | Ter o Claude Desktop instalado | DO; não usado nesta versão (PE) |
| Selecionar skill automaticamente | Não existe parâmetro oficial | O pedido começa com "Use o plugin Dinamize Copilot (skill X)", e o Claude escolhe a skill pela descrição | VP (formato do pedido); seleção depende do Claude |
| Enviar automaticamente / API | Não: exigiria chave de API (custo da Dinamize) ou automação não autorizada | — | Fora do escopo por decisão (custo e políticas) |

Resultado: todo processamento de IA ocorre na conta Claude do cliente; a Dinamize não paga IA.

## Navegadores e plataformas da extensão
- Chrome 116 ou superior (painel lateral). Edge e outros Chromium com painel lateral: provável, PE.
- Telas reconhecidas: Dinamize Marketing (`panel.dinamize.com`, 25 telas mapeadas + genérica) e Dinamize Studio (`studio.dinamize.com.br`, genérica).
