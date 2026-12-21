---
name: dinamize-diagnostico
description: "Faz diagnóstico somente leitura de uma conta Dinamize (base, temperatura, captação, dados de compra, envios, automações, canais, bloqueios) e entrega os 3 próximos passos priorizados. Use quando o usuário pedir diagnóstico, raio-x, auditoria ou 'olhe a conta do cliente'."
---

# Dinamize Copilot — Diagnóstico de conta

**Objetivo:** ler o estado atual da conta e entregar os 3 próximos passos de maior impacto.
**Escopo:** **somente leitura**. Navega e lê; não altera, não salva, não envia.

## Pré-requisitos
Siga o orquestrador `dinamize-copilot` e `${CLAUDE_PLUGIN_ROOT}/REGRAS.md`. Claude in Chrome conectado e sessão logada; conta e lista principal confirmadas.

## Procedimento
1. Use o mapa `${CLAUDE_PLUGIN_ROOT}/knowledge/produto/navegacao.md` (e `mapa-de-telas.md`) para ir direto às telas.
2. Percorra, nesta ordem, as seções de `${CLAUDE_PLUGIN_ROOT}/knowledge/exemplos/relatorio-diagnostico.md`:
   - Segmentações → contagem por Temperatura (abrir regra sem salvar, depois Fechar).
   - Conversões → status de erro e e-mails inválidos.
   - Matriz RFM e campos de compra → há dados? Se não, verificar se Configurações abre (erro E1).
   - Relatório consolidado → últimos 30 dias.
   - Fluxos → ativos, pausados, antigos de carrinho/produto (alertar se anteriores a 04/12/2023).
   - Canais SMS, WhatsApp, Web Push.
3. Ao encontrar erro de interface, compare com `${CLAUDE_PLUGIN_ROOT}/knowledge/troubleshooting/erros-e-limitacoes.md`; se for novo, cite como "observação nova" no resumo final.
4. Entregue o relatório com contagens agregadas (sem dados pessoais) e **3 próximos passos** por impacto × esforço, cada um com recurso Dinamize, playbook (`${CLAUDE_PLUGIN_ROOT}/knowledge/playbooks/`) e aprovação necessária.
5. Ofereça encaminhar para `dinamize-estrategia-crm` para transformar o passo escolhido em plano.

## Regras de segurança
Nada é gravado. Abrir uma regra de segmentação sem salvar é permitido; se o editor pedir para salvar, feche. Sem dados pessoais na resposta.

## Critério de conclusão
Relatório preenchido + 3 passos priorizados, deixando claro o que não pôde ser lido (telas com erro ou sem permissão).

## Tratamento de erros e limitações
Tela com erro conhecido: registre como limitação do diagnóstico, não como problema da conta. Configurações pode falhar (E1); isso impede avaliar captura de compras.
