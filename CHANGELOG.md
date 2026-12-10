# CHANGELOG — repositório dinamize-copilot

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). O histórico detalhado do conhecimento do plugin está em `plugins/dinamize/CHANGELOG.md` e `plugins/dinamize/TRAINING_LOG.md`.

## [0.1.0] — 2026-12-10
### Adicionado
- Repositório privado `DinaGits/dinamize-copilot` como fonte central e versionada.
- Plugin **Dinamize Copilot 0.1.0** em `plugins/dinamize/` (conteúdo integral do build interno Nexos.jr 0.3.11: 9 skills, referências 00–13, knowledge, playbooks, cenários, templates, testes, backlog). Validado com `claude plugin validate`.
- Marketplace `dinamize` em `.claude-plugin/marketplace.json`.
- Políticas em `security/` (4 níveis de ação, confirmação, privacidade/LGPD, permissões).
- Extensão Chrome **Dinamize Copilot** (MV3, painel lateral): identificação de tela, sugestões, biblioteca de comandos, guias/checklists, destaque de elementos, preparo de prompt para o Claude.
- Conteúdo da extensão em `content/` com manifesto de versão e verificação de integridade (SHA-256).
- Scripts de validação e empacotamento, testes e GitHub Actions (CI e release).
- Documentação: arquitetura, implantação por ambiente/plano, manutenção, atualização de conhecimento, limitações, roadmap, inventário da auditoria.
### Removido
- Nada.
