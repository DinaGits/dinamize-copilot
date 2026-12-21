# Pós-compra, recompra, cross-sell, upsell e fidelização

## Pós-compra
- **Recurso:** Navegação no site → "Compra realizada" (com captura) ou URL de pedido concluído → Enviar e-mail (agradecimento, cuidados com o produto, pedido de avaliação) [DO].
- **Atualizar dados:** "Registrar venda" (estágio CLIENTE + valor) ou campo "Total em compras" incrementado [DO].

## Recompra
- **Receita oficial:** campo "Data da última compra" + gatilho de URL de pedido concluído com data dinâmica Hoje + Verificação diária "N dias atrás" [DO 4000119892]. Tela de Verificação diária validada (campo, operador, 60 dias atrás) [VP].
- **N dias:** ciclo médio de recompra do produto (usar "Média de recompra" quando disponível) [IN].
- **Segmentação pronta:** modelo de segmentação **Recompra** [VP].

## Cross-sell e upsell
- **Recurso:** segmentação por "Ticket médio", "Total gasto", "Quantidade de pedidos" + envio pontual com categoria complementar; Assistente de fluxo tem objetivo "Cross sell" (sem retorno na conta de teste) [VP/PV].
- Upsell: segmentar ticket médio acima da mediana e oferecer linha premium [IN].

## Fidelização
- **Recurso:** Matriz RFM (Campeões, VIPs, Não perder) como regra de segmentação; Score para engajamento [VP].
- **Ações:** acesso antecipado a lançamentos para Campeões/VIPs; programa de pontos fora da Dinamize, comunicado por ela [IN].
- **Sem dados de compra:** usar Temperatura = quentes + Score acumulado como proxy de fidelidade [VP].
