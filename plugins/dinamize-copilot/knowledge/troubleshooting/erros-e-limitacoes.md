# Erros conhecidos, limitações e contornos (10/12/2026)

| # | Sintoma | Impacto | Contorno | Evid. |
|---|---|---|---|---|
| E1 | Configurações (`#!/mkt/config`) dá erro e abre em branco | Bloqueia lead tracking, captura de compras, campos personalizados, RFM real | Abrir chamado (Ajuda > Chamados); pedir ao cliente acesso de admin | VP |
| E2 | Calendário inteligente e Assistente de fluxo (IA) rodam 40–90 s e não retornam nada | Sem sugestão automática | Montar calendário manualmente com `knowledge/exemplos/plano-de-campanha.md` | VP |
| E3 | `form_input` não grava texto em alguns campos | Valor não salvo | Clicar no campo e digitar | VP |
| E4 | Botão "Enviar e-mail" sem resposta | Envio parado | Recarregar, usar "Agendar" → "Enviar agora", rolar e clicar [SUBSTITUÍDO em 11/12/2026: recarregar, conferir na listagem se o envio não foi criado e repetir pelo agendamento aprovado; "Enviar agora" só com pedido explícito de envio imediato] | VP |
| E5 | Clique por coordenada falha | Ação não ocorre | Usar referência do elemento (find) | VP |
| E6 | Menu Conversões/Score reabre seleção de lista | Navegação repetida | Escolher lista no modal e "Selecionar lista" | VP |

## Limitações de produto
| # | Limitação | Consequência | Evid. |
|---|---|---|---|
| L1 | "Não visualizaram" só lista envios pontuais não enviados | Repique deve ser criado antes do disparo original | VP |
| L2 | "Divisão da base em partes iguais" desabilitada em lista pequena | A/B manual inviável em bases mínimas | VP |
| L3 | Restrições de fim de semana/horário não valem para Verificação diária | Definir horário no próprio gatilho | VP |
| L4 | Fluxos não são retroativos | Contatos que já cumpriram a condição antes não entram | DO |
| L5 | Campos de compra (ticket, pedidos, RFM) dependem de captura de compras | Sem lead tracking, segmentações de compra ficam vazias | DO + PV |
| L6 | Help só renderiza em navegador | Ler artigos pelo Chrome | VP |

## Adicionado em 10/12/2026 (Sessão 6) [VP]
- O código-fonte do CKEditor (e-mail) fecha tags sozinho enquanto se digita, e o HTML fica duplicado. Contorno: digitar na textarea do bloco "Código customizado" do editor de pop-up (aba à parte, sem salvar), copiar e colar no código-fonte.
- O Claude in Chrome não abre URLs `data:`; a caixa de busca do Google aceita no máximo 2048 caracteres.
- Duplicar pop-up reaproveita o mesmo formulário (as mudanças valem para os dois pop-ups).
- O pop-up não avança sem "O pop-up deve aparecer quando" preenchido (é regra: perguntar ao usuário).
- Não há cadastro de cupons na Dinamize; o cupom é texto (em testes, use cupom fictício).
