---
name: dinamize-email-campanhas
description: "Opera e-mails e campanhas na Dinamize: modelos, criação, agendamento de envio, teste A/B, repique e revisão pré-disparo. Use quando o usuário pedir e-mail, newsletter, campanha, envio ou agendamento na Dinamize."
---

# Nexos.jr — E-mail e campanhas

Siga as regras gerais do Nexos.jr: opere só pelo Claude in Chrome, na conta Dinamize indicada; prefira rascunhos; peça confirmação explícita antes de envio, agendamento, ativação, publicação, importação, exportação, exclusão ou alteração em massa; nunca use API/console. Antes de operar, leia `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md`, `02-seguranca.md` e `00-memoria-operacional.md` (mesma pasta) — este último estabelece o protocolo obrigatório de memória operacional via Google Drive (consultar `AGENTE_DINAMIZE` antes de executar; registrar em `02_HISTORICO/` só quando houver algo novo — reaproveito de playbook já validado sem divergência só atualiza o contador em `05_CONTROLE/controle_procedimentos.md`; e, se descobrir um procedimento novo, criar/atualizar playbook em `01_PLAYBOOKS/`).

## Referências
- Leitura obrigatória: `04-email-modelos-envios.md` e `07-relatorios-entregabilidade.md`. Para repique: `06-piloto-repique.md`.

## Procedimento
1. Reutilize modelos salvos; nunca altere o original, trabalhe em cópia.
2. Percorra as etapas do envio, confira assunto, remetente, público, data/hora e fuso da conta.
3. Rode a revisão pré-disparo: links, personalização, assunto/pré-header, público apto e histórico recente de envios ao mesmo público.
4. **Nunca** escolha "Enviar agora" no lugar de "Agendar envio". Agendamento exige aprovação explícita com o resumo completo.
5. Repique: só ative se a interface comprovar o vínculo com o envio exato e a avaliação de não abertura, conforme `06-piloto-repique.md`; caso contrário deixe em rascunho e explique o bloqueio.
6. Encerre diferenciando configurado, salvo, agendado, ativo, disparado e entregue. Inclua o fechamento da Regra 5 da memória operacional (reaproveitou playbook ou descobriu procedimento novo, e se criou registro novo em `02_HISTORICO/` ou se bastou atualizar o contador por já ser procedimento validado sem novidades).

## Criar o HTML do e-mail (Dinamize Studio)
Quando o usuário pedir um e-mail novo para virar modelo, gere o HTML no **Dinamize Studio** (`https://studio.dinamize.com.br/novo-email`) e importe em Modelos. Leia e siga `${CLAUDE_PLUGIN_ROOT}/knowledge/dinamize-studio.md`:
- primeiro acesso: onboarding Marca e cores → Estilo → Topo e rodapé;
- já configurado: confira a identidade (uma por conta; não sobrescreva sem autorização) → Modelos prontos / Gerar com IA → editor → Finalizar → "Copiar código HTML";
- na Dinamize: Novo modelo → "Em branco (com código fonte)" → Código-Fonte → colar → trocar fotos por URL se preciso → Concluir → Salvar modelo.
Troque todo texto fictício do modelo por fatos do cliente e informe pendências (descadastro, fotos de banco, logo).

## E-mail perfeito por cliente (v0.3.4)
Para criar e-mail de cliente com qualidade final, siga `knowledge/email-perfeito-por-cliente.md`: gere os banners com IA no Studio ("Criar um banner" e "Criar uma variação", sem logo nem texto na arte), troque as fotos dos produtos por URL real na Dinamize, corrija o link do banner secundário, remova "R$" vazio e passe o checklist final antes de propor envio.
