# Relatório de migração de conhecimento (0.3.0, 21/12/2026)

Base de comparação: branch `codex/produto-comercial` (PR #2, plugin interno 0.2.1, cliente 0.2.2, extensão 0.2.x). Nada foi reescrito no histórico do Git; os arquivos removidos continuam nos commits e nos branches/PRs anteriores.

## 1. Mapeamento dos arquivos do plugin
| Antes (`plugins/dinamize/…`) | Agora (`plugins/dinamize-copilot/…`) |
|---|---|
| `knowledge/{documentacao-oficial,navegacao,dinamize-studio,segmentacao-e-dados,envios-canais-relatorios,relatorios-extracao-analise}.md` | `knowledge/produto/` |
| `knowledge/{fluxos-automacao,landing-pages,popups-cupom-fluxo-conversao,email-perfeito-por-cliente}.md` | `knowledge/procedimentos/` |
| `knowledge/erros-e-limitacoes.md` | `knowledge/troubleshooting/` |
| `playbooks/*` | `knowledge/playbooks/` |
| `scenarios/cenarios-por-segmento.md` | `knowledge/estrategias/` |
| `templates/*` | `knowledge/exemplos/` |
| `GLOSSARY.md` | `knowledge/glossario/glossario.md` |
| `AGENTS.md` (regras do plugin) | `REGRAS.md` |
| `CHANGELOG.md` (plugin) | `training/CHANGELOG-legado-plugin.md` + novo `CHANGELOG.md` |
| `TRAINING_LOG.md`, `backlog/backlog.md` | `training/` |
| `tests/casos-de-teste.md` | `evaluations/casos-iniciais-simulados.md` (e `evaluations/cenarios.json`) |
| skill `dinamize-automacoes-captacao` | `dinamize-automacoes` (conteúdo preservado; landing pages viraram skill própria) |
Conteúdo dos arquivos movidos: **inalterado**, exceto atualização de caminhos internos e as correções listadas na seção 4.

## 2. Conhecimento extraído da extensão antes da remoção
| Origem (removida) | Destino |
|---|---|
| `chrome-extension/data/routes.json` / `content/routes.json` (26 telas, padrões de rota, dicas, alertas, evidência) | `knowledge/produto/mapa-de-telas.md` |
| `content/guides.json` (10 guias com passos e checklists) | `knowledge/procedimentos/guias-rapidos.md` |
| `content/commands.json` (25 pedidos: prompt, skill, nível, confirmação, evidência) | `knowledge/exemplos/biblioteca-de-pedidos.md` |
| Histórico de auditoria e homologações (`docs/test-report.md`, `docs/issues-fixed.md`) | `evaluations/historico-homologacoes-0.2.md` (somente o que é do plugin) |
| `docs/commercial-acceptance.md` | `evaluations/homologacao-real-claude.md` |
Sem equivalência no plugin (descartado, pois só existia por causa da extensão): manifesto MV3, painel lateral, onboarding, geração de prompt, canal assinado, página de instalação, ícones, testes E2E. Descrições do canal e da Chrome Web Store ficam no Git.

## 3. Removido
`chrome-extension/`, `content/`, `tests/` (extensão, E2E, fixtures), `package.json`, `distribution/site/`, `docs/images/`, `docs/chrome-web-store.md`, `docs/test-report.md`, `docs/issues-fixed.md`, `docs/{claude-integration,costs,deployment,inventory,knowledge-update,security-report}.md` (úteis incorporados em `architecture`, `distribution`, `compatibility`, `technical-limitations`), `scripts/{build_channel,build_content}.py`, workflow `homologacao.yml`, `distribution/{plugin-cliente.json,exclude-cliente.txt,cliente-overlays/}`.

## 4. Alterado deliberadamente (conteúdo)
- Memória operacional no Drive: **obrigatória → opcional** (texto original preservado em `00-memoria-operacional.md`).
- Orquestrador: sem menu obrigatório; menu virou `dinamize-menu` opcional.
- Persona interna e regras do piloto interno movidas para `references/06-piloto-repique.md` seção 0 (preservadas, rotuladas).
- Nome anterior do produto: removido de todos os arquivos distribuíveis. Verificação automática (`scripts/validate.py`).
- Limitação T14 marcada desatualizada (REG-2026-0002).

## 5. Comparação 0.3.11 × 0.2.0 (pedida no §6 do escopo)
- **Pacote original 0.3.11:** não está no repositório. O `v0.1.0` declara importar "o conteúdo integral do build interno 0.3.11", mas o ZIP original não existe para conferir. **Equivalência não verificada** (REG-2026-0001, status `pending-validation`). Ação: o mantenedor fornece o ZIP original e se faz comparação arquivo a arquivo.
- **Pacote distribuível 0.2.0:** corresponde ao `dinamize-copilot-cliente` 0.2.2 nas branches do PR. Tem nove skills, como o original; **igualdade de quantidade não prova igualdade de conteúdo**. O pacote do cliente era derivado do interno por sanitização (textos substituídos, arquivos internos excluídos), então o cliente tinha menos conteúdo. Isso agora é gerado por `scripts/clientpkg.py`.

## 6. Contradições e itens a revalidar
| Item | Situação |
|---|---|
| T14 (plugins no Chat) | Documentação atual contradiz o registro antigo; confirmar em piloto |
| "Enviar agora" | Procedimento antigo validado em 10/12 foi substituído em 11/12 por "Agendar" aprovado; mantido marcado `[SUBSTITUÍDO]` |
| Skills de pop-up (Roleta) | Bloco Roleta sem procedimento validado (PE) |
| Operações nível 4 | Nenhuma homologada em conta real de cliente |
| Rotas e alertas do `mapa-de-telas.md` | Eram validados contra páginas simuladas na extensão; reconfirmar na Dinamize real |
