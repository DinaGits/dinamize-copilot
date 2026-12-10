# Inventário da auditoria — 10/12/2026

Origem auditada: `Dinamize_Copilot_V2-0.3.11-v10.zip` (plugin interno **Nexos.jr 0.3.11**, `displayName` "Dinamize Copilot V2"), enviado pelo mantenedor, mais a memória do projeto disponível nesta sessão.

## Resumo
| Item | Encontrado |
|---|---|
| Skills | 9: `dinamize-nexos-jr` (menu/roteamento), `dinamize-copilot` (operador geral + referências 00–13), `dinamize-contatos-segmentacao`, `dinamize-email-campanhas`, `dinamize-automacoes-captacao`, `dinamize-relatorios-crm`, `dinamize-diagnostico`, `dinamize-estrategia-crm`, `dinamize-popup-incrivel` |
| Referências operacionais | 14 (00 memória operacional … 13 fontes e lacunas) |
| Base de conhecimento | 11 arquivos em `knowledge/` (navegação, segmentação, fluxos, envios/canais, erros, documentação oficial, Studio, relatórios, e-mail perfeito, pop-ups, landing pages) |
| Playbooks / cenários / templates / testes | 6 / 1 / 3 / 1 |
| Subagentes, comandos, hooks, conectores MCP | **Nenhum** no pacote (o plugin é só de skills) |
| Scripts auxiliares | Nenhum |
| APIs | Só documentação conceitual (`references/10-integracoes-api-conceitos.md`); o agente é proibido de usar API |
| Credenciais / tokens / e-mails pessoais | Nenhum encontrado (varredura automática) |
| Dependências externas | Claude in Chrome; sessão Dinamize logada; Google Drive (opcional, memória `AGENTE_DINAMIZE`); Dinamize Studio |

## Onde está cada conhecimento
| Conhecimento | Armazenado em arquivo? | Observação |
|---|---|---|
| Procedimentos, navegação, erros, estratégias, testes práticos (sessões 1–11) | Sim, no plugin | Fonte única preservada integralmente em `plugins/dinamize/` |
| Memória operacional por conta (playbooks/histórico) | Fora do repositório | Pasta `AGENTE_DINAMIZE` no Google Drive do usuário; não acessível nesta sessão, não copiada (pode conter dados de clientes) |
| Diretrizes do mantenedor (usar `scriptlari.dinamizeweb.com.br` e cupons fictícios em testes; Studio = studio.dinamize.com.br; Builder para LPs) | Sim | Já estavam no plugin (`CHANGELOG` 0.3.5–0.3.7, `knowledge/`) |
| Dinamize Atendo, CRM de Vendas, rota do editor de pop-ups | **Não** | Lacunas registradas em `docs/technical-limitations.md` |

## Maturidade (escala da `CAPABILITIES.md`, 0–5)
Navegação 4 · Segmentação 4 · Envio de e-mail 4 · Fluxos 4 · Repique 4 · Modelos HTML 4 · Estratégia 4 · RFM 3 · Campanhas 3 · Recompra 3 · Relatórios 3 · Diagnóstico 3 · Score 2 · Canais SMS/WhatsApp/Push 2 · IA nativa 2 · Webhooks 2 · Lead tracking 1.

## O que mudou na migração para o repositório
- `plugin.json`: `name` `dinamize-nexos-jr` → `dinamize-copilot`; `version` 0.3.11 → **0.1.0** (primeira versão distribuível; linhagem registrada no `CHANGELOG.md` do plugin); `displayName` "Dinamize Copilot"; `license` e `homepage` adicionados.
- Adicionados: `.claude-plugin/icon.png` e uma entrada 0.1.0 no `CHANGELOG.md` do plugin.
- Nenhum outro arquivo do plugin foi alterado ou removido.

## Instalações encontradas na conta do mantenedor
Nesta sessão aparecem três cópias instaladas do mesmo plugin: `dinamize-copilot-v2`, `dinamize-copilot-v3` e `dinamize-nexos-jr`, além de skills avulsas `dinamize-copilot` e `dinamize-popup-incrivel`. Recomenda-se manter só o `dinamize-copilot` deste repositório para evitar skills duplicadas disputando o mesmo pedido.

## Arquivos do plugin
| Arquivo | Tipo | Título / finalidade | Bytes | Evidências citadas |
|---|---|---|---|---|
| `.claude-plugin/icon.png` | Manifesto | Ícone do plugin (gerado em 10/12/2026) | 23516 |  |
| `.claude-plugin/plugin.json` | Manifesto | Manifesto do plugin | 681 |  |
| `AGENTS.md` | Governança | AGENTS.md — Como o agente sênior Dinamize trabalha | 1768 | DO,IN,PE,VP |
| `CAPABILITIES.md` | Governança | CAPABILITIES — Matriz de competências (10/12/2026) | 2571 |  |
| `CHANGELOG.md` | Governança | CHANGELOG | 5025 |  |
| `GLOSSARY.md` | Governança | GLOSSARY | 1432 | DO,IN,ND,PE,PV,VP |
| `KNOWLEDGE_INDEX.md` | Governança | KNOWLEDGE_INDEX — Base de conhecimento do agente sênior Dinamize | 3692 | DO,IN,ND,PE,PV,VP |
| `README.md` | Governança | Dinamize Nexos.jr | 2895 |  |
| `TRAINING_LOG.md` | Governança | TRAINING_LOG | 11687 |  |
| `backlog/backlog.md` | Backlog | Backlog de treinamento | 1534 | VP |
| `knowledge/dinamize-studio.md` | Conhecimento | Dinamize Studio — guia operacional (gerar HTML de e-mail e importar co | 12165 | VP |
| `knowledge/documentacao-oficial.md` | Conhecimento | Fontes oficiais consultadas (complementa o catálogo D01–D29 de 13-font | 1906 | DO |
| `knowledge/email-perfeito-por-cliente.md` | Conhecimento | E-mail perfeito para qualquer cliente — procedimento e checklist | 4213 | VP |
| `knowledge/envios-canais-relatorios.md` | Conhecimento | Envios, campanhas, canais, relatórios, IA e webhooks | 5160 | DO,ND,PE,VP |
| `knowledge/erros-e-limitacoes.md` | Conhecimento | Erros conhecidos, limitações e contornos (10/12/2026) | 2500 | DO,PV,VP |
| `knowledge/fluxos-automacao.md` | Conhecimento | Fluxos de automação | 5609 | DO,PE,VP |
| `knowledge/landing-pages.md` | Conhecimento | Landing pages na Dinamize — criação validada (editor padrão) | 9158 |  |
| `knowledge/navegacao.md` | Conhecimento | Navegação — mapa de menus e URLs (painel Dinamize Marketing) | 2244 | VP |
| `knowledge/popups-cupom-fluxo-conversao.md` | Conhecimento | Pop-up com grade de produtos + cadastro + cupom + fluxo de conversão | 6363 | VP |
| `knowledge/relatorios-extracao-analise.md` | Conhecimento | Relatórios de envio — como extrair e como analisar | 8867 | IN,PV,VP |
| `knowledge/segmentacao-e-dados.md` | Conhecimento | Segmentação e dados do contato | 8400 | DO,PV,VP |
| `playbooks/README.md` | Playbook | Playbooks de ciclo de vida → recursos reais da Dinamize | 800 |  |
| `playbooks/abandono.md` | Playbook | Abandono de carrinho e de navegação | 1200 | DO,IN,ND,VP |
| `playbooks/aquisicao-primeira-compra.md` | Playbook | Aquisição e primeira compra | 1345 | IN,PV,VP |
| `playbooks/pos-compra-recompra-fidelizacao.md` | Playbook | Pós-compra, recompra, cross-sell, upsell e fidelização | 1510 | DO,IN,PV,VP |
| `playbooks/reativacao-sazonais.md` | Playbook | Reativação e campanhas sazonais | 1314 | DO,IN,VP |
| `playbooks/repique.md` | Playbook | Repique por não abertura | 1073 | PE,VP |
| `scenarios/cenarios-por-segmento.md` | Cenário | Cenários por segmento de e-commerce | 1348 | IN |
| `skills/dinamize-automacoes-captacao/SKILL.md` | Skill | dinamize-automacoes-captacao | 2646 |  |
| `skills/dinamize-contatos-segmentacao/SKILL.md` | Skill | dinamize-contatos-segmentacao | 2338 |  |
| `skills/dinamize-copilot/SKILL.md` | Skill | dinamize-copilot | 7669 |  |
| `skills/dinamize-copilot/references/00-memoria-operacional.md` | Referência operacional | 00 — Memória operacional (Google Drive): consultar, executar, registra | 12281 |  |
| `skills/dinamize-copilot/references/01-operacao-navegador.md` | Referência operacional | 01 — Operação pelo navegador: do zero à conclusão | 7429 |  |
| `skills/dinamize-copilot/references/02-seguranca.md` | Referência operacional | 02 — Política de segurança e aprovações | 5002 |  |
| `skills/dinamize-copilot/references/03-contatos-segmentacoes.md` | Referência operacional | 03 — Contatos, campos, marcadores, importação e segmentação | 8508 |  |
| `skills/dinamize-copilot/references/04-email-modelos-envios.md` | Referência operacional | 04 — E-mail marketing: do modelo ao agendamento | 9073 |  |
| `skills/dinamize-copilot/references/05-fluxos-automacao.md` | Referência operacional | 05 — Fluxos de automação: raciocínio e montagem segura | 8604 |  |
| `skills/dinamize-copilot/references/06-piloto-repique.md` | Referência operacional | 06 — Piloto de ponta a ponta: quentes → e-mail → repique | 9912 |  |
| `skills/dinamize-copilot/references/07-relatorios-entregabilidade.md` | Referência operacional | 07 — Relatórios, entregabilidade e qualidade de execução | 5842 |  |
| `skills/dinamize-copilot/references/08-outros-canais.md` | Referência operacional | 08 — SMS, WhatsApp e Web Push | 4515 |  |
| `skills/dinamize-copilot/references/09-captacao-sites.md` | Referência operacional | 09 — Captação, formulários, landing pages, pop-ups e Lead Tracking | 7278 |  |
| `skills/dinamize-copilot/references/10-integracoes-api-conceitos.md` | Referência operacional | 10 — Integrações e arquitetura conceitual da API | 6328 |  |
| `skills/dinamize-copilot/references/11-estrategia-cs-produto.md` | Referência operacional | 11 — Estratégia operacional de Marketing, CS e Produto | 5379 |  |
| `skills/dinamize-copilot/references/12-homologacao-qa.md` | Referência operacional | 12 — Homologação, testes, avaliação e evolução | 7638 |  |
| `skills/dinamize-copilot/references/13-fontes-e-lacunas.md` | Referência operacional | 13 — Fontes, rastreabilidade e cobertura | 10951 |  |
| `skills/dinamize-diagnostico/SKILL.md` | Skill | dinamize-diagnostico | 1658 |  |
| `skills/dinamize-email-campanhas/SKILL.md` | Skill | dinamize-email-campanhas | 3481 |  |
| `skills/dinamize-estrategia-crm/SKILL.md` | Skill | dinamize-estrategia-crm | 2057 | DO,VP |
| `skills/dinamize-nexos-jr/SKILL.md` | Skill | dinamize-nexos-jr | 5470 |  |
| `skills/dinamize-popup-incrivel/SKILL.md` | Skill | dinamize-popup-incrivel | 10126 |  |
| `skills/dinamize-relatorios-crm/SKILL.md` | Skill | dinamize-relatorios-crm | 2648 |  |
| `templates/email-boas-vindas.html` | Template |  | 3519 |  |
| `templates/plano-de-campanha.md` | Template | Modelo — plano de campanha / jornada | 630 | DO,IN,ND,PE,PV,VP |
| `templates/relatorio-diagnostico.md` | Template | Modelo — diagnóstico de conta | 736 |  |
| `tests/casos-de-teste.md` | Teste | Casos de teste do agente (pedidos simulados) | 2178 | PE |
