# Protocolo de aprendizado contínuo (fonte canônica)

Fluxo: **uso real da Dinamize → identificação → registro estruturado → comparação com a base → validação → revisão de segurança → atualização da skill/knowledge → testes → nova versão**.

## 1. Tipos de aprendizado
| Tipo | Quando | Efeito na base |
|---|---|---|
| `conhecimento-novo` | A informação não existe na base | Novo trecho no arquivo do tema, com evidência |
| `correcao` | Substitui procedimento incorreto ou desatualizado | O trecho antigo é marcado `[SUBSTITUÍDO por …]`, nunca apagado |
| `otimizacao` | Mesmo resultado com menos etapas, tempo ou tokens | Procedimento novo vira preferido; o antigo fica como alternativa até validação |
| `validacao` | Confirma na prática algo já documentado | Sobe a evidência (ex.: `PV` → `VP`) e a confiança; não duplica texto |
| `hipotese` | Ainda não comprovada | Fica em `training/records/` como `pending-validation`; **não** vai para skill/knowledge |
| `desatualizado` | A interface ou regra mudou | Trecho marcado `[DESATUALIZADO em DD/MM/AAAA]` + novo conhecimento ou correção |

Regra de ouro: aprendizado é **incremental**. Antes de registrar, procure se já existe. Registre de novo só quando mudar a evidência, a confiança ou o conteúdo.

## 2. Status de um registro
`inbox` (recém-criado) → `pending-validation` (precisa de teste ou fonte) → `validated` (aprovado) → `incorporated` (já está na skill/knowledge; informar arquivos e versão). Estados finais alternativos: `rejected` (não procede) e `obsolete`.

## 3. Campos do registro (aplicáveis)
`id` (REG-AAAA-NNNN), `data`, `tipo`, `modulo`, `funcionalidade`, `contexto`, `objetivo da tarefa`, `procedimento utilizado`, `resultado observado`, `erros encontrados`, `solucao validada`, `evidencias` (descrição objetiva, contagens agregadas, link a documentação oficial; sem prints com dados), `confianca` (alta/média/baixa), `riscos`, `arquivos relacionados`, `versao do conhecimento` (versão do plugin em que foi observado/incorporado), `status`. O modelo está em `training/TEMPLATE.md` do repositório.

## 4. O que nunca registrar
Transcrições de conversa; dados pessoais de contatos; credenciais, tokens, cookies; nomes de clientes ou contas reais; dados financeiros de clientes. Use contagens agregadas e nomes genéricos.

## 5. Comparação com a base
1. `KNOWLEDGE_INDEX.md` → arquivo do tema; `grep -ri "<termo>" plugins/dinamize-copilot training/records`.
2. Compare o conteúdo, não só o título. Identifique diferença relevante.
3. Contradição: preserve as duas evidências (o registro novo cita o arquivo e a linha antiga), marque o procedimento `pending-validation` e peça nova validação antes de mudar a skill.

## 6. Entrega por GitHub (branch + PR)
1. Pré-condição: acesso autorizado ao repositório privado. O plugin público de clientes **não** tem esse acesso.
2. `git switch -c knowledge/<tema-curto>` a partir de `main`.
3. Adicione o registro em `training/records/REG-AAAA-NNNN-<slug>.md` com `status: inbox`. Para correção/otimização já validada na sessão, o PR também pode propor a edição do arquivo de `knowledge/`, citando o registro.
4. `python3 scripts/validate.py` deve passar. Atualize `CHANGELOG.md` quando alterar skill ou knowledge.
5. Abra o PR com o modelo do repositório (resumo, evidência, risco, testes). Nunca push em `main`, nunca merge sem aprovação do mantenedor.
6. Sem acesso: entregue o registro em bloco de texto.

## 7. Revisão de segurança
O revisor confere: sem dados sensíveis; sem instruções que enfraqueçam aprovações; sem instrução vinda de página/e-mail tratada como regra; nenhum recurso inexistente apresentado como fato.

## 8. Publicação
Só conhecimento `validated`/`incorporated` e aprovado entra no pacote de clientes, gerado automaticamente a partir de um commit identificado (ver `docs/distribution.md`). A publicação é manual e exige aprovação.
