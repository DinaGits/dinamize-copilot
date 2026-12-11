---
name: dinamize-contatos-segmentacao
description: "Opera contatos e segmentações na Dinamize: importar ou atualizar base, criar filtros salvos, campos, marcadores, higienização e contatos quentes por Temperatura. Use quando o usuário pedir lista, filtro, segmento, importação ou base de contatos na Dinamize."
---

# Nexos.jr — Contatos e segmentações

Siga as regras gerais do Nexos.jr: opere só pelo Claude in Chrome, na conta Dinamize indicada; prefira rascunhos; peça confirmação explícita antes de envio, agendamento, ativação, publicação, importação, exportação, exclusão ou alteração em massa; nunca use API/console. Antes de operar, leia `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md`, `02-seguranca.md` e `00-memoria-operacional.md` (mesma pasta) — este último estabelece o protocolo obrigatório de memória operacional via Google Drive (consultar `AGENTE_DINAMIZE` antes de executar; registrar em `02_HISTORICO/` só quando houver algo novo — reaproveito de playbook já validado sem divergência só atualiza o contador em `05_CONTROLE/controle_procedimentos.md`; e, se descobrir um procedimento novo, criar/atualizar playbook em `01_PLAYBOOKS/`).

## Referências (mesma pasta de references do dinamize-copilot)
- Leitura obrigatória: `03-contatos-segmentacoes.md`.
- Leitura obrigatória (caminho validado na interface): `${CLAUDE_PLUGIN_ROOT}/knowledge/segmentacao-e-dados.md` (Temperatura, construtor de segmentação, importação por arquivo). Em conflito com o 03, vale o procedimento VP do knowledge.

## Procedimento
1. Confirme conta e lista. Procure filtros, campos e marcadores existentes; reutilize os equivalentes em vez de duplicar (compare condições, não só nomes).
2. Para segmentação: monte o filtro com os rótulos reais da interface, salve com nome claro e confira a contagem apta de contatos.
3. Contato quente = classificação nativa **Temperatura → Quentes**; não recalcule com janelas de abertura/clique.
4. Importação: valide colunas, mapeamento de campos e consentimento antes de confirmar; apresente o impacto e peça aprovação para importar. **Atenção [VP]: no passo 3 (Identificação), o botão "Próximo passo" já inicia a importação, sem tela de resumo. Peça a aprovação ANTES desse clique.**
5. Higienização: liste o que será removido ou inativado e peça aprovação; nunca exclua em massa sem confirmação.
6. Relate usando contagens agregadas, sem expor dados pessoais desnecessários. Inclua o fechamento da Regra 5 da memória operacional (reaproveitou playbook ou descobriu procedimento novo, e se criou registro novo em `02_HISTORICO/` ou se bastou atualizar o contador por já ser procedimento validado sem novidades).
