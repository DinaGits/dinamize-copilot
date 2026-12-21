# CHANGELOG — repositório dinamize-copilot

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). O histórico detalhado do conhecimento do plugin está em `training/CHANGELOG-legado-plugin.md` e `plugins/dinamize/TRAINING_LOG.md`.

## [0.3.0] — 2026-12-21
Reestruturação definitiva: o projeto passa a ser **somente** a estrutura oficial de conhecimento, skills, procedimentos, estratégias, regras e distribuição do plugin Dinamize Copilot para o Claude.
### Adicionado
- Plugin `dinamize-copilot` 0.3.0 (nome e identidade únicos) e plugin interno `dinamize-copilot-treinamento` com o protocolo de aprendizado contínuo (`training/`, `docs/continuous-learning.md`, prompt mestre).
- Skill `dinamize-landing-pages`; `dinamize-automacoes-captacao` passou a `dinamize-automacoes`.
- Conhecimento migrado da extensão: `mapa-de-telas.md` (26 telas), `guias-rapidos.md` (10 guias) e `biblioteca-de-pedidos.md` (25 pedidos), mais `mapa-de-cobertura-crm.md`.
- Pipeline: `scripts/validate.py`, `scripts/build_dist.py` (pacote público sanitizado, reprodutível, com checksums e origem no commit), testes estruturais, cenários de avaliação e regressão (`evaluations/`), workflows de CI, pacote candidato (artefato do Actions) e release manual com publicação protegida.
- Documentação: arquitetura, distribuição, compatibilidade, estado do projeto, instalação/atualização para clientes, relatório de migração.
### Alterado
- Orquestrador `dinamize-copilot` reescrito (sem menu obrigatório, carregamento progressivo). `dinamize-menu` virou descoberta opcional.
- Memória no Google Drive passou a ser opcional.
- Base reorganizada em `knowledge/{produto,procedimentos,playbooks,estrategias,troubleshooting,exemplos,glossario}`; `plugins/dinamize/` passou a `plugins/dinamize-copilot/`.
- Nome anterior do produto removido de todos os pacotes comerciais.
### Removido
- Extensão própria do Chrome (código, testes, empacotamento, canal assinado, página de instalação e documentação da Chrome Web Store). O conhecimento operacional foi migrado antes; o histórico do Git e as releases anteriores foram preservados. Ver `docs/migration-report.md`.

## [Preparação comercial da extensão — PR #2, não lançada]

- Conversa e execução no painel Cowork do Claude in Chrome. A extensão Dinamize atua como guia contextual e deixa de copiar pedidos ou inseri-los em URLs. Marca e comando Copilot padronizados.
- Contexto isolado por janela, com atualização ao navegar e trocar de aba. Candidatos: extensão e conteúdo 0.2.1, plugin cliente 0.2.2.

- Handoff pelo painel com instruções persistentes, recuperação de falha de cópia e acesso à configuração. Pedidos gerados usam contexto da tela sem valores da rota.
- E2E automatizado no CI com chave efêmera para o canal simulado. O processo retorna erro quando uma verificação falha.
- Release em rascunho por disparo manual na main, com validação da versão e checksum do ZIP do canal quando gerado.

## [0.2.0] — 2026-12-11
### Adicionado
- Canal público de distribuição (`scripts/build_channel.py`): marketplace do Claude, página de instalação, downloads e manifesto `stable.json` assinado (ECDSA P-256), para clientes sem acesso ao GitHub privado. Publicação depende de autorização.
- Extensão 0.2.0: atualização de conteúdo pelo canal com verificação de assinatura, SHA-256, host e estrutura; rollback; verificação automática (desligável); aviso de nova versão do plugin e da extensão; botão "Abrir no Claude (nova aba)" com o pedido preenchido (`claude.ai/new?q=`); página de boas-vindas na instalação; "Versão mínima do plugin" nos pedidos.
- Pacote do cliente sanitizado (`scripts/clientpkg.py`, `distribution/sanitize-cliente.json`, overlay de memória opcional) e verificação de termos internos no `validate.py`.
- Testes: canal (assinatura Python↔extensão, adulteração, chave errada, host externo, rollback, prefill) e E2E em Chrome (`tests/e2e/`).
- Documentação: `docs/distribution.md`, `docs/compatibility.md`, `docs/security-report.md`, `docs/test-report.md`, `docs/costs.md`, `docs/issues-fixed.md`; guia do cliente reescrito.
- Workflow Release: disparo manual (`workflow_dispatch`) e canal assinado opcional (segredo `DZ_CHANNEL_SIGNING_KEY`).
### Alterado
- Versão do conteúdo da extensão independente (`content/VERSION`); `content/content-config.json` com canal e chave pública.
### Removido
- Nada.

## [0.1.0] — 2026-12-10
### Adicionado
- Repositório privado `DinaGits/dinamize-copilot` como fonte central e versionada.
- Plugin **Dinamize Copilot 0.1.0** em `plugins/dinamize/` (conteúdo integral do build interno Copilot 0.3.11: 9 skills, referências 00–13, knowledge, playbooks, cenários, templates, testes, backlog). Validado com `claude plugin validate`.
- Marketplace `dinamize` em `.claude-plugin/marketplace.json`.
- Políticas em `security/` (4 níveis de ação, confirmação, privacidade/LGPD, permissões).
- Extensão Chrome **Dinamize Copilot** (MV3, painel lateral): identificação de tela, sugestões, biblioteca de comandos, guias/checklists, destaque de elementos, preparo de prompt para o Claude.
- Conteúdo da extensão em `content/` com manifesto de versão e verificação de integridade (SHA-256).
- Scripts de validação e empacotamento, testes e GitHub Actions (CI e release).
- Documentação: arquitetura, implantação por ambiente/plano, manutenção, atualização de conhecimento, limitações, roadmap, inventário da auditoria.
### Removido
- Nada.
