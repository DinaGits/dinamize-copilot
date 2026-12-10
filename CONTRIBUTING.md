# Como contribuir

## Fluxo
1. Crie uma branch a partir de `main`: `knowledge/<tema>`, `feat/<tema>`, `fix/<tema>` ou `docs/<tema>`.
2. Siga o [CLAUDE.md](CLAUDE.md): consulte o conhecimento existente antes de escrever, não apague nada, use códigos de evidência.
3. Rode `python3 scripts/validate.py` e `npm test`.
4. Abra Pull Request preenchendo o template (o que mudou, evidência, nível de risco, impacto no cliente).
5. Revisão do mantenedor. Conteúdo `IN`/`PE` pode entrar no repositório, mas **não** vira instrução definitiva no pacote do cliente sem validação.
6. Release: o mantenedor atualiza versões (`plugin.json`, `marketplace.json`, `chrome-extension/manifest.json`, `content/content-manifest.json`), o `CHANGELOG.md` e cria a tag `vX.Y.Z`. O GitHub Actions gera os zips na Release.

## Convenções
- Commits: `tipo(escopo): resumo` — tipos `knowledge`, `feat`, `fix`, `docs`, `chore`, `test`, `security`.
- Versão semântica: conteúdo novo = minor; correção = patch; mudança de estrutura/instalação = major (após 1.0).
- Português do Brasil em todo conteúdo voltado ao usuário.

## Classificação de conhecimento
| Status | Código | Vai para o cliente? |
|---|---|---|
| Validado por uso prático | VP | Sim |
| Validado por documentação oficial | DO | Sim |
| Parcialmente validado | PV | Sim, com ressalva explícita |
| Pendente / inferido | PE / IN | Só como hipótese sinalizada |
| Desatualizado ou substituído | `[DESATUALIZADO]` / `[SUBSTITUÍDO]` | Mantido para histórico, nunca como instrução |
