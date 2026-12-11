# CLAUDE.md — instruções para sessões de trabalho neste repositório

Este repositório é a **fonte central e versionada** do conhecimento do Dinamize Copilot. Toda sessão de treinamento, correção ou evolução do agente deve usá-lo como referência.

## Antes de escrever qualquer coisa
1. Leia `plugins/dinamize/KNOWLEDGE_INDEX.md` e `plugins/dinamize/CAPABILITIES.md`.
2. Procure o assunto (`grep -ri`) em `plugins/dinamize/` antes de criar arquivo novo. Prefira acrescentar uma seção ao arquivo existente a criar outro. Nunca duplique nem contradiga conteúdo sem resolver a contradição.
3. Leia `security/execution-policy.md` antes de qualquer operação na Dinamize.

## Regras invariáveis
- **Não apague** conhecimento, skill ou documento. Conteúdo superado é marcado `[SUBSTITUÍDO por …]` ou `[DESATUALIZADO em DD/MM/AAAA]`, não removido.
- Todo fato novo leva código de evidência (`VP`, `DO`, `PV`, `IN`, `ND`, `PE` — definidos em `KNOWLEDGE_INDEX.md`) e data.
- Não invente resultados de teste. Se não foi observado ou documentado, é `IN` ou `PE`.
- Nunca registrar credenciais, tokens, cookies, e-mails ou dados pessoais de contatos. Use contagens agregadas. Nomes de clientes só em arquivos internos (ver `distribution/exclude-cliente.txt`).
- Testes na Dinamize: conta de teste, site `scriptlari.dinamizeweb.com.br`, cupons fictícios, prefixo `TREINAMENTO_`.
- Pacote do cliente: nomes de clientes, contas, listas e pessoas internas podem ficar no repositório, mas **todo termo novo desse tipo** deve entrar em `distribution/sanitize-cliente.json` (substituição + `proibidos`). `validate.py` bloqueia o PR se algum termo interno chegar ao pacote do cliente.
- Ao subir a versão do plugin, atualize também a linha "Versão instalada do plugin" em `skills/dinamize-nexos-jr/SKILL.md` e, se o conteúdo da extensão mudar, `content/VERSION`.
- Nunca coloque a chave privada do canal (`dinamize-canal-assinatura.pem`) no repositório.

## Onde registrar
| Descoberta | Arquivo |
|---|---|
| Caminho de tela, URL, botão | `plugins/dinamize/knowledge/navegacao.md` + `content/routes.json` se afetar a extensão |
| Erro ou limitação | `plugins/dinamize/knowledge/erros-e-limitacoes.md` |
| Procedimento validado | arquivo de `knowledge/` do tema + linha no `TRAINING_LOG.md` |
| Nova competência | `CAPABILITIES.md` |
| Lacuna | `backlog/backlog.md` |
| Novo comando para a extensão | `content/commands.json` |

## Entrega
Trabalhe em branch (`knowledge/<tema>`, `feat/<tema>`, `fix/<tema>`), rode `python3 scripts/validate.py`, abra Pull Request com o template e atualize `CHANGELOG.md`. Só o mantenedor publica release.
