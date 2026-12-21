# Mapa de cobertura do conhecimento estratégico de CRM

Criado em 21/12/2026 para orientar o agente sobre **onde cada tema de CRM está documentado** e **onde há lacuna**. Regra: recomende apenas o que está ligado a um recurso real da Dinamize; onde o mapa indicar lacuna, diga que não há procedimento validado e ofereça alternativa viável. Esta tabela foi montada por busca textual na base em 21/12/2026; é um mapa de localização, não uma avaliação de qualidade.

| Tema | Onde está | Situação |
|---|---|---|
| Ciclo de vida do cliente | `knowledge/playbooks/README.md` (escolha do estágio) | Coberto |
| Jornada do cliente | `skills/dinamize-copilot/references/11-estrategia-cs-produto.md`, `knowledge/exemplos/plano-de-campanha.md` | Parcial: sem mapa de jornada completo |
| Captação de leads | `playbooks/aquisicao-primeira-compra.md`, `procedimentos/landing-pages.md`, `procedimentos/popups-cupom-fluxo-conversao.md`, ref. `09` | Coberto (editor de roleta: PE) |
| Conversão (pop-up/LP → lista → fluxo) | `procedimentos/popups-cupom-fluxo-conversao.md`, `produto/segmentacao-e-dados.md` (Conversões) | Coberto |
| Segmentação comportamental | `produto/segmentacao-e-dados.md` (abas de dados, comportamento e conversões), ref. `03` | Coberto |
| Segmentação RFM | `produto/segmentacao-e-dados.md`, `playbooks/pos-compra-recompra-fidelizacao.md` | Parcial: sem dados de compra na conta de teste (PV) |
| Recompra | `playbooks/pos-compra-recompra-fidelizacao.md` | Coberto como receita; resultado não medido |
| Fidelização e retenção | `playbooks/pos-compra-recompra-fidelizacao.md`, `estrategias/cenarios-por-segmento.md` | Parcial |
| Recuperação de inativos | `playbooks/reativacao-sazonais.md` | Coberto como receita |
| Carrinho abandonado e produtos visitados | `playbooks/abandono.md` | Coberto; depende de tracking de compras (`PE` para validação ponta a ponta) |
| Recomendações de produtos | `playbooks/aquisicao-primeira-compra.md`, `produto/segmentacao-e-dados.md` | Parcial |
| Comunicação multicanal (SMS, WhatsApp, Web Push) | `produto/envios-canais-relatorios.md`, ref. `08` | Parcial: WhatsApp sem modelo aprovado e Web Push não homologados |
| Calendário comercial e sazonais | `playbooks/reativacao-sazonais.md`, `estrategias/cenarios-por-segmento.md` | Coberto; IA de calendário com erro conhecido |
| Personalização | `produto/envios-canais-relatorios.md`, `produto/dinamize-studio.md` | Parcial |
| Entregabilidade | ref. `07`, `produto/relatorios-extracao-analise.md` | Coberto |
| Receita direta e influenciada | ref. `11`, `playbooks/pos-compra-recompra-fidelizacao.md` | Parcial: depende de captura de compras |
| Análise de campanhas | `produto/relatorios-extracao-analise.md` | Coberto |
| Diagnóstico de contas | skill `dinamize-diagnostico`, `knowledge/exemplos/relatorio-diagnostico.md` | Coberto |
| Testes A/B | `produto/envios-canais-relatorios.md`, `troubleshooting/erros-e-limitacoes.md` | Parcial: A/B nativo só em lista maior |
| Otimização de conversão (LP/pop-up) | `procedimentos/landing-pages.md`, `procedimentos/popups-cupom-fluxo-conversao.md` | Parcial |
| Estratégias para e-commerce | `estrategias/cenarios-por-segmento.md`, playbooks | Coberto |
| Estratégias para empresas de serviços | — | **Lacuna**: não há playbook nem cenário; não improvise |
| Dinamize Service, Atendo, CRM de Vendas | `skills/dinamize-copilot/references/08-outros-canais.md`, `11` (só conceito) | **Lacuna**: sem procedimentos homologados |
| Integrações (Shopify, Make, n8n etc.) | `skills/dinamize-copilot/references/10-integracoes-api-conceitos.md` (só conceito) | **Lacuna**: sem procedimento validado nesta base; criar `knowledge/integracoes/` quando houver conteúdo aprovado |

Lacunas são preenchidas pela Dinamize a partir de uso validado. Se o usuário precisar de um procedimento ainda não coberto, diga isso, ofereça a alternativa viável e sugira acionar o Suporte Dinamize.
