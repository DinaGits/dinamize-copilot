# Preparação da Chrome Web Store

**Nome** · Dinamize Copilot

**Finalidade única** · Ajudar usuários da Dinamize a identificar as tarefas disponíveis na tela atual e preparar pedidos para o Claude na conta do próprio usuário.

**Descrição sugerida** · Abra o painel lateral na Dinamize para consultar guias, encontrar comandos por tela e preparar pedidos para sua conta Claude. Para executar tarefas na plataforma com assistência do Claude, configure o plugin Dinamize Copilot e o Claude in Chrome e use sua sessão Dinamize.

| Permissão | Justificativa para revisão |
|---|---|
| `sidePanel` | Exibe guias e comandos ao lado do painel Dinamize. |
| `storage` | Guarda preferências, progresso de configuração e cache de guias e comandos. A sessão da extensão mantém o contexto da aba. |
| `clipboardWrite` | Copia o pedido ou endereço do marketplace quando o usuário solicita. |
| `https://panel.dinamize.com/*` e `https://studio.dinamize.com.br/*` | Reconhece a tela pela URL e permite destacar controles visíveis por solicitação do usuário. |

## Dados e política de privacidade

Use esta descrição técnica para preencher as declarações da loja e revisar a política com a Dinamize.

- A extensão processa localmente URL e título das abas Dinamize e consulta textos visíveis para destacar controles. Os pedidos gerados incluem nomes catalogados de produto, módulo e tela. O campo do pedido aceita edição pelo usuário.
- Ao escolher abrir o chat com o pedido preenchido, o texto editado é incluído na URL de `claude.ai`. O fluxo Claude in Chrome copia o pedido para colagem manual. O tratamento pelo Claude segue as condições da Anthropic e da conta usada.
- As preferências e os dados baixados ficam no armazenamento da extensão. A consulta opcional ao canal acessa arquivos públicos para obter metadados e JSON assinados. A verificação não envia a URL da aba ou o pedido ao canal.
- O pacote executa apenas código incluído na instalação. O manifesto remoto é assinado, e os JSON passam por verificação de origem, SHA-256 e estrutura.

## Entrega ao mantenedor

1. Após aprovar a versão candidata, gerar os ZIPs com `python3 scripts/build_dist.py`. Conferir `SHA256SUMS.txt` e selecionar apenas `dinamize-copilot-chrome-vX.Y.Z.zip`, com `manifest.json` na raiz.
2. Aprovar e hospedar a política de privacidade em uma URL pública oficial da Dinamize. Confirmar o contato oficial de suporte e as declarações de tratamento de dados no painel de desenvolvedores.
3. Com dados fictícios, capturar boas-vindas, painel com sugestões e revisão do pedido. Revisar as imagens para remover dados internos. Fornecer aos revisores instruções de acesso de teste pelo canal da loja, se necessárias.
4. Validar a disponibilidade da página de instalação, do marketplace e do canal antes de divulgar a instalação a clientes. Seguir o [roteiro de homologação](commercial-acceptance.md).
5. Enviar para revisão e publicar somente após autorização do mantenedor.

Referências oficiais. [Prepare a listagem](https://developer.chrome.com/docs/webstore/prepare) · [Preencha as declarações de privacidade](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) · [Políticas da Chrome Web Store](https://developer.chrome.com/docs/webstore/program-policies/policies)
