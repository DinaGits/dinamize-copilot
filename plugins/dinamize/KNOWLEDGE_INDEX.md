# KNOWLEDGE_INDEX — Base de conhecimento do agente sênior Dinamize

Ponto de entrada da base criada no treinamento de 10/12/2026 (v0.3.0). Leia só o arquivo que o pedido exige (divulgação progressiva).

## Níveis de evidência usados nesta base
| Código | Significado |
|---|---|
| **VP** | Validado na prática — executado ou observado na interface em conta de teste |
| **DO** | Confirmado pela documentação oficial (help.dinamize.com, manuais, blog oficial) |
| **PV** | Parcialmente validado — parte observada, parte depende de pré-requisito não disponível |
| **IN** | Inferido — dedução coerente, ainda sem prova |
| **ND** | Não disponível — recurso ausente ou bloqueado na conta testada |
| **PE** | Pendente — precisa de teste ou fonte |

Os códigos antigos de `skills/dinamize-copilot/references/13-fontes-e-lacunas.md` (D/U/P/V/H) continuam válidos dentro daquele arquivo; não foram alterados.

## Onde está cada coisa
| Preciso de… | Arquivo |
|---|---|
| Regras do agente, ordem de leitura, segurança | `AGENTS.md` |
| O que o agente sabe fazer e em que nível (0–5) | `CAPABILITIES.md` |
| Menus, URLs e caminhos de clique | `knowledge/navegacao.md` |
| Regras de segmentação, temperatura, RFM, score, conversões | `knowledge/segmentacao-e-dados.md` |
| Fluxos: modelos, gatilhos, tarefas, opções, repique | `knowledge/fluxos-automacao.md` |
| Envios, campanhas, canais, relatórios, IA, webhooks | `knowledge/envios-canais-relatorios.md` |
| Erros conhecidos, limitações e contornos | `knowledge/erros-e-limitacoes.md` |
| Fontes oficiais lidas, com data | `knowledge/documentacao-oficial.md` |
| Estratégias de ciclo de vida → recursos reais | `playbooks/` (ver `playbooks/README.md`) |
| Adaptação por segmento de e-commerce | `scenarios/cenarios-por-segmento.md` |
| Modelos de plano e diagnóstico | `templates/` |
| Pedidos simulados para validar o agente | `tests/casos-de-teste.md` |
| O que falta aprender | `backlog/backlog.md` |
| Histórico do treinamento | `TRAINING_LOG.md`, `CHANGELOG.md` |
| Termos | `GLOSSARY.md` |

## Skills que usam esta base
- `dinamize-estrategia-crm` — objetivo de negócio → plano operacional na Dinamize.
- `dinamize-diagnostico` — leitura da conta e priorização.
- Todas as skills existentes passam a poder consultar `knowledge/` via a tabela de roteamento do `dinamize-copilot`.

- `knowledge/dinamize-studio.md` — Dinamize Studio (studio.dinamize.com.br): primeiro acesso, uso já configurado, editor, exportação e importação como modelo na Dinamize. [VP 10/12/2026]
- `knowledge/relatorios-extracao-analise.md` — Relatórios de envio: onde fica cada relatório, abas do detalhe do envio, Consolidado, Consumo, como extrair e como analisar (fórmulas, alertas, formato de entrega). [VP 10/12/2026]
- `knowledge/email-perfeito-por-cliente.md` — Procedimento e checklist do e-mail perfeito para qualquer cliente: banners gerados por IA no Studio ("Criar um banner" / "Criar uma variação"), importação e acabamento no CKEditor. [VP 10/12/2026]
- Aprendizados de segmentação e agendamento desta sessão: ver `TRAINING_LOG.md` (Sessão 5).
- `knowledge/popups-cupom-fluxo-conversao.md` — Pop-up com grade de produtos + formulário, duplicar para outro site, cupom fictício, fluxo de Conversão que entrega o cupom, colar HTML no CKEditor. Site padrão de testes: scriptlari.dinamizeweb.com.br. [VP 10/12/2026]
- `knowledge/landing-pages.md` — Landing pages: criar no editor padrão (modelo Oferta de produto 06), bloco Formulário com lista e campos obrigatórios, Data de término obrigatória, salvar sem publicar e conferir "Não publicada". [VP 10/12/2026] Editor padrão por diretriz: **Dinamize Builder** (§"Dinamize Builder", VP sessão 8); o editor padrão Drag and Drop fica como alternativa. [atualizado em 11/12/2026]
