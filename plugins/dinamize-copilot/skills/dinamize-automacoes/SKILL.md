---
name: dinamize-automacoes
description: "Opera automações e captação por tracking na Dinamize: fluxos (boas-vindas, recompra, carrinho, repique), tracking do site e canais SMS, WhatsApp e Web Push. Para landing pages e formulários use dinamize-landing-pages; para pop-ups e roletas visuais use dinamize-popup-incrivel."
---

# Dinamize Copilot — Automações e canais

**Objetivo:** montar fluxos de automação e configurar canais com segurança, sem ativar nada sem aprovação.
**Escopo:** fluxos (gatilhos, condições, esperas, ações), tracking do site, SMS, WhatsApp, Web Push. Landing pages e formulários: `dinamize-landing-pages`. Pop-up/roleta: `dinamize-popup-incrivel`.

## Pré-requisitos
Siga o orquestrador `dinamize-copilot`: leia antes de operar `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md` e `02-seguranca.md`. Claude in Chrome conectado, sessão logada, conta confirmada.

## Referências
- Fluxos: `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/05-fluxos-automacao.md` e `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/fluxos-automacao.md`. Tracking: `09-captacao-sites.md`. Outros canais: `08-outros-canais.md`.
- Sequências sugeridas: `${CLAUDE_PLUGIN_ROOT}/knowledge/playbooks/aquisicao-primeira-compra.md`, `pos-compra-recompra-fidelizacao.md`, `abandono.md`, `repique.md`.

## Procedimento
1. Inspecione fluxos e ativos existentes antes de criar; evite duplicidade e reentrada indevida.
2. Monte fluxos em rascunho: gatilho, condições, esperas e ações; revise o que pode acionar outras automações. **[VP] Na Dinamize, "Salvar automação" deixa o fluxo ATIVO: clique "Pausar automação" antes de salvar** (ver `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/fluxos-automacao.md`).
3. **Ativar exige aprovação explícita** com o impacto descrito.
4. Canais (SMS, WhatsApp, Web Push): inspecione sem ativar; WhatsApp depende de modelos aprovados e Web Push não está homologado (`PE`).
5. Relate o estado real (rascunho, salvo/pausado, ativo) e pendências de aprovação.

## Regras de segurança
Ativação, disparo, ativação de webhook e qualquer "Salvar" que ative são ações críticas (aprovação explícita). Fluxo de teste: pausar antes de salvar; prefixo `TREINAMENTO_` só em testes.

## Critério de conclusão
Fluxo reaberto na listagem e conferido: nome, gatilho, condições, esperas, ações e estado "Pausado" (ou "Ativo" só com aprovação).

## Tratamento de erros e limitações
Consulte `${CLAUDE_PLUGIN_ROOT}/knowledge/troubleshooting/erros-e-limitacoes.md` (ex.: IA do assistente de fluxo sem retorno, Configurações com erro). Repique sobre envio futuro: ver `06-piloto-repique.md`. Operação validada só em conta de teste.

## Exemplo
"Crie um fluxo de boas-vindas" → verificar fluxos existentes → montar a partir do playbook → Pausar → Salvar → conferir "Pausado" → pedir aprovação para ativar.
