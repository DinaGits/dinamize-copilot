# Dinamize Copilot — canal de distribuição para clientes

Este repositório é **público e gerado automaticamente**. Ele contém apenas o conteúdo **autorizado para clientes**:

- **Página de instalação:** `index.html` (GitHub Pages).
- **Marketplace do Claude:** `.claude-plugin/marketplace.json` + `plugins/dinamize-copilot/` (plugin sanitizado). No Claude: Personalizar → Plugins → Adicionar marketplace → `DinaGits/dinamize-copilot-dist`.
- **Canal da extensão:** `stable.json` (assinado com ECDSA P-256) + `content/<versão>/` (somente dados JSON).
- **Downloads:** `downloads/` (plugin e extensão) + `SHA256SUMS.txt`.

Não edite aqui: as mudanças são feitas no repositório interno da Dinamize e publicadas por `scripts/build_channel.py`.
Conteúdo proprietário da Dinamize, licenciado para uso por clientes Dinamize.
