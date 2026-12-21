---
name: dinamize-email-campanhas
description: "Opera e-mails e campanhas na Dinamize: modelos, criação, agendamento de envio, teste A/B, repique e revisão pré-disparo. Use quando o usuário pedir e-mail, newsletter, campanha, envio ou agendamento na Dinamize."
---

# Dinamize Copilot — E-mail e campanhas

**Objetivo:** preparar, revisar e (com aprovação) agendar e-mails e campanhas com qualidade e sem disparos indevidos.
**Escopo:** modelos, envios pontuais, campanhas, A/B, repique, e-mail HTML pelo Dinamize Studio. Automação por fluxo: `dinamize-automacoes`. Públicos: `dinamize-contatos-segmentacao`.

## Pré-requisitos
Siga o orquestrador `dinamize-copilot`: leia antes de operar `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md` e `02-seguranca.md`. Claude in Chrome conectado, sessão logada, conta/lista confirmadas.

## Referências
- Obrigatória: `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/04-email-modelos-envios.md` e `07-relatorios-entregabilidade.md`. Repique: `06-piloto-repique.md`.
- Revisão pré-disparo e repique em passos curtos: `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/guias-rapidos.md`.

## Procedimento
1. Reutilize modelos salvos; nunca altere o original, trabalhe em cópia.
2. Percorra as etapas do envio, confira assunto, remetente, público, data/hora e fuso da conta.
3. Rode a revisão pré-disparo: links, personalização, assunto/pré-header, público apto e histórico recente de envios ao mesmo público.
4. **Nunca** escolha "Enviar agora" no lugar de "Agendar envio". Agendamento exige aprovação explícita com o resumo completo.
5. Repique: só ative se a interface comprovar o vínculo com o envio exato e a avaliação de não abertura, conforme `06-piloto-repique.md`; caso contrário deixe em rascunho e explique o bloqueio.

### Criar o HTML do e-mail (Dinamize Studio)
Quando o usuário pedir um e-mail novo para virar modelo, gere o HTML no **Dinamize Studio** (`https://studio.dinamize.com.br/novo-email`) e importe em Modelos. Leia e siga `${CLAUDE_PLUGIN_ROOT}/knowledge/produto/dinamize-studio.md`:
- primeiro acesso: onboarding Marca e cores → Estilo → Topo e rodapé;
- já configurado: confira a identidade (uma por conta; não sobrescreva sem autorização) → Modelos prontos / Gerar com IA → editor → Finalizar → "Copiar código HTML";
- na Dinamize: Novo modelo → "Em branco (com código fonte)" → Código-Fonte → colar → trocar fotos por URL se preciso → Concluir → Salvar modelo.
Troque todo texto fictício do modelo por fatos do cliente e informe pendências (descadastro, fotos de banco, logo).

### E-mail perfeito por cliente
Para e-mail de cliente com qualidade final, siga `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/email-perfeito-por-cliente.md`: gere os banners com IA no Studio ("Criar um banner" e "Criar uma variação", sem logo nem texto na arte), troque as fotos dos produtos por URL real na Dinamize, corrija o link do banner secundário, remova "R$" vazio e passe o checklist final antes de propor envio.

## Regras de segurança
Enviar, agendar, testar envio real e ativar repique são ações críticas: aprovação explícita e específica, invalidada se público, conteúdo, data ou conta mudarem. Se o horário de agendamento passar durante a operação, não envie nem reagende por conta própria.

## Critério de conclusão
Encerre diferenciando configurado, salvo, agendado, ativo, disparado e entregue, e informando público, modelo, assunto/remetente, aptos observados (com horário), data/hora/fuso e estado.

## Tratamento de erros e limitações
Consulte `${CLAUDE_PLUGIN_ROOT}/knowledge/troubleshooting/erros-e-limitacoes.md` antes de repetir uma ação que falhou. O mecanismo nativo de repique sobre envio futuro ainda não foi confirmado (`PE`): sem prova do vínculo na interface, não ative.

## Exemplo
"Prepare a newsletter de Black Friday para quem abriu nos últimos 90 dias" → filtro de Temperatura (ou reutilização do equivalente) → modelo em cópia → revisão pré-disparo → resumo e pedido de aprovação para **agendar** (nunca enviar agora).
