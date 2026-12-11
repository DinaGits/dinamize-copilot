# Abandono de carrinho e de navegação

## Carrinho abandonado
- **Recurso:** modelo **Carrinho abandonado** ou Navegação no site com domínio validado (integrações Bagy, Irroba, GTM) [VP modelo + DO].
- **Pré-requisito:** script do site + lead tracking monitorando interesses e compras; o fluxo precisa distinguir carrinho de compra concluída antes de ativar [DO 4000200320].
- **Sequência:** 1 h (lembrete com itens) → 24 h (prova social/frete) → 72 h (incentivo, se a margem permitir) [IN].
- **Cuidado:** fluxos antigos (antes de 04/12/2023) devem ser inativados ao migrar — só com aprovação.
- **Evidência:** fluxo `[Teste Copilot] Carrinho abandonado` salvo pausado [VP]; disparo real ND (sem tracking na conta de teste).

## Abandono de navegação / produto visitado
- **Recurso:** modelos **Produto visitado** e **Produtos de interesse**; Navegação no site → "Navegação específica – Lead Tracking" com URL contendo um texto [VP/DO].
- **Uso:** categoria ou produto visto ≥1 vez sem compra em N dias; 1–2 e-mails no máximo.
- **Alternativa sem tracking:** segmentação "Clicaram em uma URL" de um envio (links de categoria) → envio pontual de follow-up [VP].
