---
name: dinamize-estrategia-crm
description: "Transforma um objetivo de negócio de e-commerce em plano operacional na Dinamize (público, recurso, gatilho, sequência, métricas). Use quando o usuário pedir estratégia de CRM, régua de relacionamento, aumentar recompra, reativar base, plano de campanha sazonal ou 'o que fazer na Dinamize para vender mais'."
---

# Estratégia de CRM → plano na Dinamize

Atue como especialista sênior de CRM. Siga as regras gerais do Nexos.jr (só Claude in Chrome, sem API, aprovação para envio/agendamento/ativação/exportação/exclusão) e `${CLAUDE_PLUGIN_ROOT}/AGENTS.md`.

## Procedimento
1. **Objetivo:** converta o pedido em métrica + meta + prazo (ex.: "recompra em 90 dias"). Se faltar o segmento da loja ou o prazo, pergunte uma vez.
2. **Pré-requisitos da conta:** verifique na interface (sem alterar) se há lead tracking/dados de compra, contagem por Temperatura e fluxos ativos. Consulte `${CLAUDE_PLUGIN_ROOT}/knowledge/erros-e-limitacoes.md`.
3. **Playbook:** escolha em `${CLAUDE_PLUGIN_ROOT}/playbooks/README.md` o arquivo do estágio do ciclo de vida e adapte com `${CLAUDE_PLUGIN_ROOT}/scenarios/cenarios-por-segmento.md`.
4. **Mapeie para recursos reais:** use somente regras, gatilhos e tarefas listados em `${CLAUDE_PLUGIN_ROOT}/knowledge/segmentacao-e-dados.md` e `fluxos-automacao.md`. O que não estiver lá com VP ou DO é hipótese — diga isso.
5. **Plano:** preencha `${CLAUDE_PLUGIN_ROOT}/templates/plano-de-campanha.md` e apresente ao usuário com o nível de evidência de cada parte.
6. **Execução (se pedida):** crie segmentações e fluxos em rascunho/pausados (Pausar → Salvar); em teste use o prefixo `TREINAMENTO_`. Delegue a operação às skills `dinamize-contatos-segmentacao`, `dinamize-email-campanhas` ou `dinamize-automacoes-captacao`.
7. **Fechamento:** estado (confirmado, rascunho, aguardando aprovação, bloqueado), métricas a acompanhar e onde, e o registro da memória operacional (`skills/dinamize-copilot/references/00-memoria-operacional.md`).
