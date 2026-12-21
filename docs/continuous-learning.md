# Aprendizado contínuo — como treinar o Dinamize Copilot

Protocolo canônico (tipos, status, campos, segurança): `plugins/dinamize-copilot-treinamento/skills/dinamize-treinamento/references/protocolo.md`. Este manual é o roteiro operacional, em 12 passos.

1. **Iniciar a sessão.** No Claude, com o marketplace interno (`/plugin marketplace add DinaGits/dinamize-copilot`, plugins `dinamize-copilot` e `dinamize-copilot-treinamento`), use o prompt mestre de `training/PROMPT_MESTRE.md`. Conta de teste e `scriptlari`, cupons fictícios, prefixo `TREINAMENTO_`.
2. **Usar o plugin interno.** O Claude lê só o necessário: `KNOWLEDGE_INDEX.md` → arquivo do tema.
3. **Executar tarefas reais** (em conta de teste) seguindo `security/execution-policy.md`.
4. **Identificar aprendizados** durante ou após a tarefa: algo novo, corrigido, mais curto, confirmado, duvidoso ou desatualizado.
5. **Corrigir/propor conhecimento.** Comparar com a base (`grep -ri`) antes de escrever. Não apagar: marcar `[SUBSTITUÍDO por …]` ou `[DESATUALIZADO em DD/MM/AAAA]`.
6. **Registrar evidência** em `training/records/REG-AAAA-NNNN-slug.md` (modelo `training/TEMPLATE.md`), sem transcrições, dados pessoais, credenciais ou clientes reais.
7. **Atualizar o GitHub:** branch `knowledge/<tema>`, commit, PR com o modelo. Sem acesso, o Claude entrega o registro estruturado em texto. O plugin público nunca escreve no repositório.
8. **Validar:** `python3 scripts/validate.py` e `python3 -m unittest discover -s tests`; hipóteses seguem `pending-validation` até teste real.
9. **Aprovar:** o mantenedor revisa segurança e evidência e faz o merge.
10. **Gerar versão pública:** subir `version`, atualizar CHANGELOG, workflow "Pacote candidato".
11. **Entregar aos clientes:** homologar o candidato e publicar no repositório público (aprovação manual). Cliente atualiza conforme `docs/atualizacao-cliente.md`.
12. **Reverter:** republicar o conteúdo anterior com versão maior; o registro correspondente passa a `obsolete`/`rejected`.

## Economia de tokens
Sessões de treino carregam o índice e o arquivo do tema, nunca a base inteira. Resultados e atalhos validados entram em `knowledge/produto/navegacao.md`, `mapa-de-telas.md` e `guias-rapidos.md`.
