---
description: Mostra a versão instalada do Dinamize Copilot, verifica se há versão nova publicada e explica como atualizar.
---

Faça, nesta ordem, sem alterar nada:

1. Leia `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json` e informe o nome e a versão instalada.
2. Consulte a versão publicada com WebFetch em `https://raw.githubusercontent.com/DinaGits/dinamize-copilot/main/plugins/dinamize-copilot/.claude-plugin/plugin.json` e leia o campo `version`. Se a consulta falhar, diga que não conseguiu verificar (rede ou bloqueio) e **não** suponha que está atualizado.
3. Compare. Se a publicada for maior, diga: "Há atualização" e mostre o procedimento de `/dinamize-copilot:atualizar`. Se for igual, diga que está em dia. Atualização só chega ao usuário quando o número da versão sobe, e não acontece sozinha em todos os ambientes.
4. Informe que o conhecimento do plugin vem do pacote instalado: a base não é lida de um repositório em tempo real.
