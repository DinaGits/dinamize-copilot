---
name: dinamize-estrategia-crm
description: "Transforma um objetivo de negócio de e-commerce em plano operacional na Dinamize (público, recurso, gatilho, sequência, métricas). Use quando o usuário pedir estratégia de CRM, régua de relacionamento, aumentar recompra, reativar base, plano de campanha sazonal ou 'o que fazer na Dinamize para vender mais'."
---

# Dinamize Copilot — Estratégia de CRM → plano na Dinamize

**Objetivo:** converter uma meta de negócio em plano executável com os recursos que a Dinamize realmente oferece.
**Escopo:** planejamento (recompra, reativação, carrinho, pós-compra, sazonais, aquisição) e, se pedido, montagem em rascunho. Execução fica com as skills operacionais.

## Pré-requisitos
Siga o orquestrador `dinamize-copilot` (só Claude in Chrome, sem API, aprovação para envio/agendamento/ativação/exportação/exclusão) e `${CLAUDE_PLUGIN_ROOT}/REGRAS.md`.

## Procedimento
1. **Objetivo:** converta o pedido em métrica + meta + prazo (ex.: "recompra em 90 dias"). Se faltar o segmento da loja ou o prazo, pergunte uma vez.
2. **Pré-requisitos da conta:** verifique na interface (sem alterar) se há lead tracking/dados de compra, contagem por Temperatura e fluxos ativos. Consulte `${CLAUDE_PLUGIN_ROOT}/knowledge/troubleshooting/erros-e-limitacoes.md`.
3. **Playbook:** escolha em `${CLAUDE_PLUGIN_ROOT}/knowledge/playbooks/README.md` o arquivo do estágio do ciclo de vida e adapte com `${CLAUDE_PLUGIN_ROOT}/knowledge/estrategias/cenarios-por-segmento.md`.
4. **Mapeie para recursos reais:** use somente regras, gatilhos e tarefas listados em `${CLAUDE_PLUGIN_ROOT}/knowledge/produto/segmentacao-e-dados.md` e `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/fluxos-automacao.md`. O que não estiver lá com VP ou DO é hipótese — diga isso. Não recomende funcionalidade inexistente; se a estratégia não for executável, explique a limitação e dê alternativa viável.
5. **Plano:** preencha `${CLAUDE_PLUGIN_ROOT}/knowledge/exemplos/plano-de-campanha.md` e apresente com o nível de evidência de cada parte.
6. **Execução (se pedida):** crie segmentações e fluxos em rascunho/pausados (Pausar → Salvar); em teste use o prefixo `TREINAMENTO_`. Delegue às skills `dinamize-contatos-segmentacao`, `dinamize-email-campanhas` ou `dinamize-automacoes`.

## Regras de segurança
Plano e rascunho são autônomos; qualquer envio, agendamento, ativação ou exportação exige aprovação explícita (ver `02-seguranca.md`).

## Critério de conclusão
Plano com objetivo, público, recurso Dinamize, gatilho, sequência, métricas e onde acompanhá-las; estado (confirmado, rascunho, aguardando aprovação, bloqueado).

## Tratamento de erros e limitações
Estratégias para empresas de serviços e conhecimento de Dinamize Service/Atendo/CRM de Vendas ainda não estão homologados nesta base. Resultados de playbooks não foram medidos com cliente real.

## Exemplo
"Quero aumentar a recompra" → métrica/meta/prazo → checar dados de compra e RFM → playbook de pós-compra/recompra → plano com fluxo pausado e métricas.
