---
name: dinamize-treinamento
description: "Uso interno da Dinamize. Conduz sessões de treinamento do Dinamize Copilot: depois de uma tarefa real na Dinamize, identifica aprendizados (conhecimento novo, correção, otimização, validação, hipótese, conhecimento desatualizado), evita duplicar o que já existe na base, registra de forma estruturada e propõe a atualização por branch e pull request. Use quando o usuário disser 'sessão de treinamento', 'registrar aprendizado', 'o que aprendemos' ou 'atualizar o Copilot'."
---

# Dinamize Copilot — Treinamento (interno)

**Objetivo:** transformar o uso real da Dinamize em conhecimento reutilizável, de forma incremental, segura e rastreável.
**Escopo:** triagem e registro de aprendizados, comparação com a base, proposta de atualização via PR. Não opera a plataforma (isso é das skills do plugin `dinamize-copilot`, que devem estar instaladas) e **não publica nada para clientes**.

## Quando usar
Início de uma sessão de treinamento, ou ao fim de uma tarefa real em que algo foi descoberto, corrigido ou confirmado.

## Pré-requisitos
- Plugin `dinamize-copilot` instalado (skills de operação).
- Acesso autorizado ao repositório `DinaGits/dinamize-copilot` (conector/CLI do GitHub) **ou**, sem ele, só o registro estruturado na resposta (passo 6).
- Protocolo completo: `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-treinamento/references/protocolo.md` (tipos, campos, modelo de registro, fluxo de PR). Leia-o ao registrar.

## Procedimento
1. **Execute a tarefa** com as skills de operação, normalmente. Use conta de teste ou, em conta real, só consulta e rascunho, com os limites de segurança do plugin.
2. **Triagem:** liste o que foi aprendido e classifique cada item em um tipo: `conhecimento-novo`, `correcao`, `otimizacao`, `validacao`, `hipotese`, `desatualizado`.
3. **Compare com a base:** procure o tema (`KNOWLEDGE_INDEX.md`, `grep -ri` em `plugins/dinamize-copilot/` e em `training/records/`). **Não registre de novo o que já existe.** Se já existe e foi confirmado de novo, registre só como `validacao` (incrementa a confiança). Se contradiz, preserve as duas evidências e marque o procedimento para nova validação.
4. **Registre** um arquivo por aprendizado a partir de `training/TEMPLATE.md`: objetivo, procedimento, resultado, erros, solução, evidência (código VP/DO/PV/IN/ND/PE), confiança, riscos, arquivos afetados e status. Nunca transcrições, dados pessoais, credenciais, nomes de clientes ou contas reais (use "conta de teste" / "cliente A").
5. **Entregue via GitHub** (se autorizado): crie branch `knowledge/<tema>` a partir de `main`, adicione o registro em `training/records/` (status `inbox`) e abra um PR com o modelo do repositório. **Nunca** faça push direto em `main`, nunca faça merge, nunca altere `plugins/dinamize-copilot/` sem o registro correspondente aprovado.
6. **Sem acesso ao GitHub:** entregue o registro completo em bloco de texto, pronto para ser salvo em `training/records/`, e diga que ele ainda precisa ser incorporado por alguém com acesso.
7. **Validação e aprovação:** `hipotese` e itens `IN`/`PE` não entram em instrução definitiva. Só um humano aprova; depois da aprovação, a atualização da skill/knowledge segue em PR próprio, com `CHANGELOG.md`, `python3 scripts/validate.py` e testes verdes.

## Regras de segurança
- O plugin público de clientes nunca escreve na base central; esta skill só existe no ambiente interno.
- Sem credenciais, tokens, dados pessoais de contatos ou informações confidenciais de clientes em nenhum registro.
- Não use conta real de cliente para testar procedimentos novos. Respeite as aprovações das ações críticas do plugin.
- Não declare algo como validado sem evidência observada ou fonte oficial; testes simulados não são homologação.

## Critério de conclusão
Cada aprendizado relevante virou um registro (ou foi descartado por já existir), com tipo, evidência e status; PR aberto (ou registro entregue na conversa); nenhuma alteração direta na base sem aprovação.

## Tratamento de erros e limitações
Se o GitHub recusar o push ou não houver acesso, caia no passo 6 e avise. Se um registro puder conter dado sensível e você não conseguir anonimizá-lo, descarte esse trecho e registre só o fato técnico. Um ID de registro repetido ou um tema duplicado: consolide em vez de criar outro.
