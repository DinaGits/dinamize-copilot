---
name: dinamize-automacoes-captacao
description: "Opera automações e captação na Dinamize: fluxos (boas-vindas, recompra, carrinho, repique), formulários, landing pages, tracking e canais SMS, WhatsApp e Web Push. Para pop-ups e roletas visuais use dinamize-popup-incrivel."
---

# Nexos.jr — Automações e captação

Siga as regras gerais do Nexos.jr: opere só pelo Claude in Chrome, na conta Dinamize indicada; prefira rascunhos; peça confirmação explícita antes de envio, agendamento, ativação, publicação, importação, exportação, exclusão ou alteração em massa; nunca use API/console. Antes de operar, leia `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md`, `02-seguranca.md` e `00-memoria-operacional.md` (mesma pasta) — este último estabelece o protocolo obrigatório de memória operacional via Google Drive (consultar `AGENTE_DINAMIZE` antes de executar; registrar em `02_HISTORICO/` só quando houver algo novo — reaproveito de playbook já validado sem divergência só atualiza o contador em `05_CONTROLE/controle_procedimentos.md`; e, se descobrir um procedimento novo, criar/atualizar playbook em `01_PLAYBOOKS/`).

## Referências
- Fluxos: `05-fluxos-automacao.md`. Captação, LP, formulários e tracking: `09-captacao-sites.md`. Outros canais: `08-outros-canais.md`.

## Procedimento
1. Inspecione fluxos e ativos existentes antes de criar; evite duplicidade e reentrada indevida.
2. Monte fluxos em rascunho: gatilho, condições, esperas e ações; revise o que pode acionar outras automações. **[VP] Na Dinamize, "Salvar automação" deixa o fluxo ATIVO: clique "Pausar automação" antes de salvar** (ver `${CLAUDE_PLUGIN_ROOT}/knowledge/fluxos-automacao.md`; sequências sugeridas em `${CLAUDE_PLUGIN_ROOT}/playbooks/aquisicao-primeira-compra.md` e `${CLAUDE_PLUGIN_ROOT}/playbooks/pos-compra-recompra-fidelizacao.md`).
3. **Ativar ou publicar exige aprovação explícita** com o impacto descrito.
4. Pop-up/roleta visual: delegue à skill `dinamize-popup-incrivel` (sempre inativo, sem tocar em regras).
5. Formulários e LPs: salve como rascunho, confira campos, destino da lista e consentimento.
6. Relate o estado real (rascunho, salvo, ativo) e pendências de aprovação. Inclua o fechamento da Regra 5 da memória operacional (reaproveitou playbook ou descobriu procedimento novo, e se criou registro novo em `02_HISTORICO/` ou se bastou atualizar o contador por já ser procedimento validado sem novidades).

## Diretriz do usuário — landing pages (10/12/2026)
- Para criar ou editar landing pages, use **sempre o editor "NOVO EDITOR (BETA) — DINAMIZE BUILDER"** no modal "Qual editor você deseja usar?". Não use o Editor padrão (Drag and Drop) sem pedido explícito.
- O Builder ainda não tem procedimento validado: explore com leitura de página, registre o que aprender em `knowledge/landing-pages.md` e siga as travas (salvar sem publicar, prefixo TREINAMENTO_, conferir "Não publicada"). [ATUALIZADO em 11/12/2026: o Builder foi validado na sessão 8 — siga `${CLAUDE_PLUGIN_ROOT}/knowledge/landing-pages.md` §"Dinamize Builder". Prefixo TREINAMENTO_ só em testes. Aprendizados novos vão no resumo final ao usuário (e na memória operacional, se autorizada); não edite arquivos do plugin durante a tarefa.]
