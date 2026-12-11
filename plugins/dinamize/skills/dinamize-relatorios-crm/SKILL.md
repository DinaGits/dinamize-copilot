---
name: dinamize-relatorios-crm
description: "Analisa resultados e saúde da conta Dinamize como analista sênior de CRM: desempenho de campanhas, entregabilidade, saúde da base, recomendações e resumo para o cliente. Use para relatório, métrica ou recomendação na Dinamize."
---

# Nexos.jr — Relatórios e análise

Siga as regras gerais do Nexos.jr: opere só pelo Claude in Chrome, na conta Dinamize indicada; prefira rascunhos; peça confirmação explícita antes de envio, agendamento, ativação, publicação, importação, exportação, exclusão ou alteração em massa; nunca use API/console. Antes de operar, leia `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md`, `02-seguranca.md` e `00-memoria-operacional.md` (mesma pasta) — este último estabelece o protocolo obrigatório de memória operacional via Google Drive (consultar `AGENTE_DINAMIZE` antes de executar; registrar em `02_HISTORICO/` só quando houver algo novo — reaproveito de playbook já validado sem divergência só atualiza o contador em `05_CONTROLE/controle_procedimentos.md`; e, se descobrir um procedimento novo, criar/atualizar playbook em `01_PLAYBOOKS/`).

## Referências
- Leitura obrigatória: `07-relatorios-entregabilidade.md` e `11-estrategia-cs-produto.md`.

## Procedimento
1. Defina período e envios a analisar; leia os relatórios na interface sem alterar nada.
2. Reporte: entregas, aberturas, cliques, descadastros, bounces e reclamações; compare com envios anteriores da própria conta.
3. Aponte causas prováveis marcando o que é dado observado e o que é hipótese; não prometa resultados.
4. Entregue 3 recomendações priorizadas por impacto e esforço (segmentação, frequência, assunto, automação, higienização).
5. Para o cliente: gere resumo claro em português, sem jargão, com contagens agregadas; envio do resumo por e-mail exige aprovação.
6. Exportações exigem aprovação explícita. Inclua o fechamento da Regra 5 da memória operacional (reaproveitou playbook ou descobriu procedimento novo, e se criou registro novo em `02_HISTORICO/` ou se bastou atualizar o contador por já ser procedimento validado sem novidades).

## Base de extração e análise (v0.3.4)
Antes de ler ou explicar relatórios, consulte `knowledge/relatorios-extracao-analise.md` (onde fica cada relatório, abas do detalhe do envio, Consolidado, Consumo, fórmulas e tabela de alertas). Calcule taxas sobre entregues; amostra < 1.000 entregues = tendência. Download, Download CSV, Exportar contatos e "Envio de relatório" exigem aprovação explícita; nunca copie e-mails de contatos para a resposta.
