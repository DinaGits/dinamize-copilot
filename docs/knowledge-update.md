# Evolução contínua do conhecimento

## Ciclo
| Etapa | O que fazer | Onde |
|---|---|---|
| 1. Identificar | Durante uma sessão, o agente nota algo novo: tela, botão, erro, atalho, funcionalidade | Sessão do Claude |
| 2. Consultar | Procurar o tema no plugin antes de escrever (evita duplicar e contradizer) | `KNOWLEDGE_INDEX.md`, `grep` |
| 3. Documentar | Acrescentar ao arquivo do tema; nunca apagar o anterior | `plugins/dinamize/knowledge/…` |
| 4. Classificar | Código de evidência + data: VP, DO, PV, IN, ND, PE; superados: `[DESATUALIZADO]`/`[SUBSTITUÍDO]` | No próprio trecho |
| 5. Revisar | Pull Request com o template | GitHub |
| 6. Validar | Conteúdo `IN`/`PE` não vira instrução definitiva para cliente; precisa de teste prático ou fonte oficial | Revisor |
| 7. Testar | `python3 scripts/validate.py`, `npm test`; casos em `plugins/dinamize/tests/casos-de-teste.md` | CI |
| 8. Versionar | `CHANGELOG.md` (raiz e plugin) + versões | PR |
| 9. Publicar | Tag `vX.Y.Z` → Release com zips | GitHub Actions |
| 10. Distribuir | Upload do zip / sync da organização / nova versão da extensão | `deployment.md` |

## Instrução para sessões de treinamento do Claude
Abra a sessão com: *"Use o repositório DinaGits/dinamize-copilot como referência central. Leia CLAUDE.md, KNOWLEDGE_INDEX.md e CAPABILITIES.md antes de agir. Registre o que aprender seguindo CLAUDE.md, em uma branch knowledge/<tema>, e abra um PR."* O `CLAUDE.md` da raiz contém as regras e a tabela "onde registrar".

## Branches
- `main`: sempre distribuível (protegida, CI verde).
- `knowledge/<tema>`: conhecimento novo. `feat/` e `fix/`: código. `release/x.y`: correções de uma versão publicada, se necessário.

## Recuperar versões anteriores
- **Arquivo ou commit**: `git revert <commit>` (nunca reescrever o histórico da `main`).
- **Release inteira**: baixar o zip da Release anterior e reenviar (plugin) ou recarregar (extensão).
- **Claude Code**: fixar o marketplace em uma tag/commit (`/plugin marketplace add DinaGits/dinamize-copilot@v0.1.0`).
- **Organização (GitHub sync)**: reverter na `main` e sincronizar de novo.
