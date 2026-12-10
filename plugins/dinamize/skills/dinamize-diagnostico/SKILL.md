---
name: dinamize-diagnostico
description: "Faz diagnóstico somente leitura de uma conta Dinamize (base, temperatura, captação, dados de compra, envios, automações, canais, bloqueios) e entrega os 3 próximos passos priorizados. Use quando o usuário pedir diagnóstico, raio-x, auditoria ou 'olhe a conta do cliente'."
---

# Diagnóstico de conta Dinamize

Siga as regras gerais do Nexos.jr e `${CLAUDE_PLUGIN_ROOT}/AGENTS.md`. Este diagnóstico **não altera nada**: só navega e lê.

## Procedimento
1. Confirme conta e lista principal. Use o mapa `${CLAUDE_PLUGIN_ROOT}/knowledge/navegacao.md` para ir direto às telas.
2. Percorra, nesta ordem, as seções de `${CLAUDE_PLUGIN_ROOT}/templates/relatorio-diagnostico.md`:
   - Segmentações → contagem por Temperatura (abrir regra sem salvar, depois Fechar).
   - Conversões → status de erro e e-mails inválidos.
   - Matriz RFM e campos de compra → há dados? Se não, verificar se Configurações abre (erro E1).
   - Relatório consolidado → últimos 30 dias.
   - Fluxos → ativos, pausados, antigos de carrinho/produto (alertar se anteriores a 04/12/2023).
   - Canais SMS, WhatsApp, Web Push.
3. Ao encontrar erro de interface, compare com `${CLAUDE_PLUGIN_ROOT}/knowledge/erros-e-limitacoes.md`; se for novo, registre no backlog e na memória operacional.
4. Entregue o relatório com contagens agregadas (sem dados pessoais) e **3 próximos passos** por impacto × esforço, cada um com recurso Dinamize, playbook (`${CLAUDE_PLUGIN_ROOT}/playbooks/`) e aprovação necessária.
5. Ofereça encaminhar para `dinamize-estrategia-crm` para transformar o passo escolhido em plano.
