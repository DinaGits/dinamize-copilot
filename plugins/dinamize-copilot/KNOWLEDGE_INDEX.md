# KNOWLEDGE_INDEX — Base de conhecimento do Dinamize Copilot

Ponto de entrada da base. Leia **só o arquivo que o pedido exige** (carregamento progressivo): localize o tema na tabela e abra apenas aquele arquivo.

## Níveis de evidência
| Código | Significado |
|---|---|
| **VP** | Validado na prática — executado ou observado na interface em conta de teste |
| **DO** | Confirmado pela documentação oficial (help.dinamize.com, manuais, blog oficial) |
| **PV** | Parcialmente validado — parte observada, parte depende de pré-requisito não disponível |
| **IN** | Inferido — dedução coerente, ainda sem prova |
| **ND** | Não disponível — recurso ausente ou bloqueado na conta testada |
| **PE** | Pendente — precisa de teste ou fonte |

Os códigos antigos de `skills/dinamize-copilot/references/13-fontes-e-lacunas.md` (D/U/P/V/H) continuam válidos dentro daquele arquivo. `IN`, `PE` e `ND` são hipóteses ou lacunas: nunca as apresente como fato.

## Onde está cada coisa
| Preciso de… | Arquivo |
|---|---|
| Regras do agente, ordem de leitura, segurança | `REGRAS.md` e `skills/dinamize-copilot/references/02-seguranca.md` |
| O que o agente sabe fazer e em que nível (0–5) | `CAPABILITIES.md` |
| **Produto** — menus, URLs, caminhos de clique | `knowledge/produto/navegacao.md` |
| Reconhecer a tela pela URL; dicas e alertas por tela | `knowledge/produto/mapa-de-telas.md` |
| Segmentação, Temperatura, RFM, score, conversões | `knowledge/produto/segmentacao-e-dados.md` |
| Envios, campanhas, canais, relatórios, IA, webhooks | `knowledge/produto/envios-canais-relatorios.md` |
| Onde fica cada relatório e como analisar (fórmulas, alertas) | `knowledge/produto/relatorios-extracao-analise.md` |
| Dinamize Studio (studio.dinamize.com.br): e-mail em HTML | `knowledge/produto/dinamize-studio.md` |
| Fontes oficiais lidas, com data | `knowledge/produto/documentacao-oficial.md` |
| **Procedimentos** — fluxos: modelos, gatilhos, tarefas, repique | `knowledge/procedimentos/fluxos-automacao.md` |
| Landing pages (editor padrão e Dinamize Builder) | `knowledge/procedimentos/landing-pages.md` |
| Pop-up com grade de produtos, cupom e fluxo de Conversão | `knowledge/procedimentos/popups-cupom-fluxo-conversao.md` |
| E-mail perfeito para qualquer cliente (banners por IA no Studio) | `knowledge/procedimentos/email-perfeito-por-cliente.md` |
| Passos curtos e checklists (pré-disparo, repique, importação…) | `knowledge/procedimentos/guias-rapidos.md` |
| **Estratégia** — playbooks de ciclo de vida | `knowledge/playbooks/README.md` |
| Adaptação por segmento de e-commerce | `knowledge/estrategias/cenarios-por-segmento.md` |
| Onde cada tema de CRM está documentado e quais são as lacunas | `knowledge/estrategias/mapa-de-cobertura-crm.md` |
| **Troubleshooting** — erros conhecidos, limitações e contornos | `knowledge/troubleshooting/erros-e-limitacoes.md` |
| **Exemplos** — pedidos típicos e nível de risco | `knowledge/exemplos/biblioteca-de-pedidos.md` |
| Modelos: plano de campanha, relatório de diagnóstico, e-mail de boas-vindas | `knowledge/exemplos/` |
| **Glossário** | `knowledge/glossario/glossario.md` |
| Integrações e conceitos de API (só conceito) | `skills/dinamize-copilot/references/10-integracoes-api-conceitos.md` |
| Fontes e lacunas do conhecimento | `skills/dinamize-copilot/references/13-fontes-e-lacunas.md` |

## Skills e quando cada uma lê a base
| Skill | Uso |
|---|---|
| `dinamize-copilot` | Orquestrador: interpreta, roteia, valida |
| `dinamize-contatos-segmentacao`, `dinamize-email-campanhas`, `dinamize-automacoes`, `dinamize-landing-pages`, `dinamize-popup-incrivel` | Operação |
| `dinamize-relatorios-crm`, `dinamize-diagnostico`, `dinamize-estrategia-crm` | Análise, leitura da conta e planejamento |
| `dinamize-menu` | Descoberta opcional |

## Notas de evidência preservadas
- Landing pages: o editor padrão por diretriz é o **Dinamize Builder** (VP, sessão 8, 11/12/2026); o editor Drag and Drop é alternativa.
- Pop-ups: site e cupons de teste são fictícios; o bloco Roleta ainda não tem procedimento validado (PE).
- Dinamize Service, Atendo e CRM de Vendas: ainda sem procedimentos homologados (arquitetura pronta para receber; não invente passos).
