---
description: Explica o procedimento oficial para atualizar o Dinamize Copilot no seu ambiente do Claude.
---

Explique ao usuário, conforme o ambiente dele (pergunte qual, se não souber):

- **Claude no navegador, aplicativo desktop ou Cowork:** Personalizar → Plugins → marketplace Dinamize → "Verificar atualizações" → atualizar. Se houver "Sincronizar automaticamente", pode ativar.
- **Plugin instalado por arquivo ZIP:** remover a versão antiga e enviar o ZIP novo indicado pela Dinamize.
- **Claude Code:** `/plugin marketplace update dinamize` e depois `claude plugin update dinamize-copilot@dinamize`.
- **Organização Team/Enterprise:** o administrador atualiza para todos nas configurações da organização.

Depois de atualizar, peça para abrir uma nova conversa e rodar `/dinamize-copilot:status`. Não execute comandos de instalação sem o usuário pedir.
