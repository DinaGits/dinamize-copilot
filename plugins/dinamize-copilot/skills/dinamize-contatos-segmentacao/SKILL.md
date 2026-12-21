---
name: dinamize-contatos-segmentacao
description: "Opera contatos e segmentações na Dinamize: importar ou atualizar base, criar filtros salvos, campos, marcadores, higienização e contatos quentes por Temperatura. Use quando o usuário pedir lista, filtro, segmento, importação ou base de contatos na Dinamize."
---

# Dinamize Copilot — Contatos e segmentações

**Objetivo:** montar e manter a base e os públicos (filtros salvos) corretamente, sem duplicar ativos nem causar efeitos não aprovados.
**Escopo:** listas, campos, marcadores, importação, higienização, filtros/segmentações (inclui Temperatura e RFM). Não envia nada (e-mail: `dinamize-email-campanhas`).

## Pré-requisitos
Siga o orquestrador `dinamize-copilot`: leia antes de operar `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md` e `02-seguranca.md`. Claude in Chrome conectado e sessão Dinamize logada; conta e lista confirmadas.

## Referências
- Obrigatória: `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/03-contatos-segmentacoes.md`.
- Obrigatória (caminho validado na interface): `${CLAUDE_PLUGIN_ROOT}/knowledge/produto/segmentacao-e-dados.md` (Temperatura, construtor de segmentação, importação por arquivo). Em conflito com o 03, vale o procedimento VP do knowledge.
- Telas e rotas: `${CLAUDE_PLUGIN_ROOT}/knowledge/produto/mapa-de-telas.md`. Guias curtos (contatos quentes, importação): `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/guias-rapidos.md`.

## Procedimento
1. Confirme conta e lista. Procure filtros, campos e marcadores existentes; reutilize os equivalentes em vez de duplicar (compare condições, não só nomes).
2. Para segmentação: monte o filtro com os rótulos reais da interface, salve com nome claro e confira a contagem apta de contatos.
3. Contato quente = classificação nativa **Temperatura → Quentes**; não recalcule com janelas de abertura/clique.
4. Importação: valide colunas, mapeamento de campos e consentimento antes de confirmar; apresente o impacto e peça aprovação para importar. **Atenção [VP]: no passo 3 (Identificação), o botão "Próximo passo" já inicia a importação, sem tela de resumo. Peça a aprovação ANTES desse clique.**
5. Higienização: liste o que será removido ou inativado e peça aprovação; nunca exclua em massa sem confirmação.

## Regras de segurança
Importação, exclusão, atualização em massa e exportação são ações críticas (aprovação explícita antes). Editar filtro usado por automação ativa muda o público dela: trate como alteração com confirmação. Nunca reabilite descadastrados, bloqueados ou inválidos. Contagens agregadas, sem expor dados pessoais.

## Critério de conclusão
Filtro/campo/importação conferido na listagem (nome, condições, contagem apta, estado). Relate o que está confirmado, em rascunho, aguardando aprovação e bloqueado.

## Tratamento de erros e limitações
Divergência de tela ou erro: consulte `${CLAUDE_PLUGIN_ROOT}/knowledge/troubleshooting/erros-e-limitacoes.md` antes de repetir. Grupos RFM só têm dados com captura de compras ativa. Conhecimento validado em conta de teste; não homologado em conta real de cliente.

## Exemplo
"Quero um público só de quem abriu e-mail nos últimos 90 dias" → Temperatura = Quentes; procurar filtro equivalente; criar/salvar; informar a contagem apta; nenhum envio é criado.
