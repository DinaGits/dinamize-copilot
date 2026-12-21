# Atualização

**Atualização só chega quando a versão do plugin sobe.** Subir um commit no GitHub não atualiza quem já instalou.

## Para o cliente
- **Pelo marketplace:** Personalizar → Plugins → o marketplace Dinamize → **Verificar atualizações** → atualizar. Se aparecer "Sincronizar automaticamente", pode ligar.
- **Por arquivo ZIP:** remova a versão antiga e envie o ZIP novo (a versão está no `CHANGELOG` do plugin e na skill de menu).
- **Claude Code:** `/plugin marketplace update dinamize` e `claude plugin update dinamize-copilot@dinamize`.
- Como saber a versão: pergunte "qual a versão do Dinamize Copilot?" ou abra o menu.

## Para o mantenedor
1. Suba a versão em `plugins/dinamize-copilot/.claude-plugin/plugin.json` (e do plugin de treinamento, mesma versão), na linha "Versão instalada" de `skills/dinamize-menu/SKILL.md` e no `CHANGELOG.md`.
2. `python3 scripts/validate.py` e `python3 -m unittest discover -s tests`.
3. PR → aprovação → merge → workflow "Pacote candidato" → homologação → publicação aprovada.
4. Se renomear o plugin, declare `renames` no marketplace público para migrar os usuários.
5. Rollback: publique de novo o conteúdo anterior com versão **maior**.
