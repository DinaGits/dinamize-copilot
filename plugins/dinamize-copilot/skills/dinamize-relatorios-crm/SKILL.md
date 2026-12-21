---
name: dinamize-relatorios-crm
description: "Analisa resultados e saúde da conta Dinamize como analista sênior de CRM: desempenho de campanhas, entregabilidade, saúde da base, recomendações e resumo para o cliente. Use para relatório, métrica ou recomendação na Dinamize."
---

# Dinamize Copilot — Relatórios e análise

**Objetivo:** ler os resultados na interface, separar dado observado de hipótese e recomendar ações priorizadas.
**Escopo:** relatórios de envio, Consolidado, Consumo, entregabilidade, saúde da base, resumo para o cliente. Somente leitura, exceto exportações aprovadas. Diagnóstico geral da conta: `dinamize-diagnostico`.

## Pré-requisitos
Siga o orquestrador `dinamize-copilot`: leia antes de operar `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md` e `02-seguranca.md`. Claude in Chrome conectado e sessão logada.

## Referências
- Obrigatória: `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/07-relatorios-entregabilidade.md` e `11-estrategia-cs-produto.md`.
- Base de extração e análise: `${CLAUDE_PLUGIN_ROOT}/knowledge/produto/relatorios-extracao-analise.md` (onde fica cada relatório, abas do detalhe do envio, Consolidado, Consumo, fórmulas e tabela de alertas).

## Procedimento
1. Defina período e envios a analisar; leia os relatórios na interface sem alterar nada.
2. Reporte: entregas, aberturas, cliques, descadastros, bounces e reclamações; compare com envios anteriores da própria conta.
3. Aponte causas prováveis marcando o que é dado observado e o que é hipótese; não prometa resultados.
4. Entregue 3 recomendações priorizadas por impacto e esforço (segmentação, frequência, assunto, automação, higienização).
5. Para o cliente: gere resumo claro em português, sem jargão, com contagens agregadas.
6. Calcule taxas sobre entregues; amostra < 1.000 entregues = tendência, não conclusão.

## Regras de segurança
Download, Download CSV, Exportar contatos e "Envio de relatório" exigem aprovação explícita; nunca copie e-mails de contatos para a resposta nem envie exportações a terceiros. Envio do resumo por e-mail exige aprovação.

## Critério de conclusão
Resposta com dados observados (com período), hipóteses identificadas como tais e 3 recomendações com impacto, esforço e aprovação necessária.

## Tratamento de erros e limitações
Relatório sem dados ou tela com erro: consulte `${CLAUDE_PLUGIN_ROOT}/knowledge/troubleshooting/erros-e-limitacoes.md`. Receita direta/influenciada depende de captura de compras ativa na conta.

## Exemplo
"Como foi minha última campanha?" → localizar o envio, ler abas do detalhe, calcular taxas sobre entregues, comparar com os 3 envios anteriores, listar 3 ações.
