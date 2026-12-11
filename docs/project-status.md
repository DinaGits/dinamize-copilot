# Estado técnico

Base do PR #1: `feat/etapa2-distribuicao` em `2e11c99`. Continuidade: `codex/produto-comercial`.

- O plugin fornece o conhecimento operacional na conta Claude do cliente. Claude in Chrome usa a sessão Dinamize do cliente para operar. O painel lateral sugere tarefas e prepara pedidos.
- O canal assinado distribui JSON e metadados. O Chrome instala o código da extensão pelo ZIP ou pela loja. O PR #1 registra a evidência da v0.2.0 no [relatório de testes](test-report.md).
- A jornada de comando agora orienta a transferência para Claude in Chrome, oferece recuperação de falha da área de transferência e dá acesso à configuração. Pedidos gerados usam nomes cadastrados de produto, módulo e tela, sem rota da aba. A abertura do chat informa o envio do pedido pela URL.
- O CI roda o E2E com Chromium do Playwright e chave efêmera em cópia temporária da extensão. A release passou a ser disparada manualmente na main, valida a versão dos manifestos e cria um rascunho.
- Validação local em 11/12/2026: validador com 0 erros e 0 avisos, 24/24 testes Node, 33/33 verificações E2E simuladas e 3/3 checksums dos ZIPs. O E2E verifica a URL passada ao navegador para o chat sem visitar o Claude autenticado.
- O empacotamento foi verificado na versão 0.2.0 herdada do PR #1. A numeração da próxima versão fica para o corte da candidata. O workflow de release não foi disparado nesta etapa.

## Próximas tarefas

| Responsável | Tarefa |
|---|---|
| Mantenedor | Revisar o PR empilhado sobre a etapa 2, aprovar a versão candidata e definir a sequência de aprovação do canal, rascunho e loja. |
| Dinamize | Revisar o texto de privacidade, hospedar a política em domínio oficial e preparar os materiais de listagem seguindo [Chrome Web Store](chrome-web-store.md). |
| Claude in Chrome | Executar o [roteiro de homologação](commercial-acceptance.md) em conta de teste e conta Claude de piloto. Validar skills e operação, registrar lacunas e retomar o treinamento operacional conforme CLAUDE.md. |

## Identidade dos pacotes de homologação

O artefato anterior gerado no commit `cc346e5` continha 55 arquivos e 9 skills. O manifesto na raiz declarava 0.2.0, mas a descrição citava 0.3.11 e a autoria ainda mencionava Customer Success. Os checksums conferiram, e o conteúdo do ZIP coincidiu com a saída do empacotador daquele commit.

- **Interno:** Dinamize Copilot — Interno (`dinamize-copilot`), 0.2.0, voltado à equipe Dinamize.
- **Clientes:** Dinamize Copilot — Clientes (`dinamize-copilot-cliente`), 0.2.1, com manifesto próprio, regra de memória opcional e versão da skill de entrada alinhada. O ZIP preserva os 55 caminhos e as 9 skills. Os dois documentos exclusivamente internos continuam como avisos na edição cliente.
- Para homologar a troca de identidade, importe o novo ZIP no Claude e confira a edição Clientes. Se o plugin antigo continuar listado, desative-o durante a validação para evitar o carregamento simultâneo das mesmas skills. A tela autenticada de importação permanece pendente de confirmação.

## Candidato com conversa nativa

- Extensão, conteúdo e plugin interno **0.2.1**. Plugin cliente **0.2.2**, com entrada **Copilot**, 9 skills e o mesmo acervo operacional. IDs de distribuição permanecem separados.
- [Decisão de integração e roteiro da prova](claude-integration.md). A conversa ocorre no painel Cowork do Claude in Chrome. O painel Dinamize é complementar, com contexto da aba da própria janela e sem copiar ou encaminhar pedidos via URL.
- O código anterior usava um contexto global que podia ser atualizado por outra janela ou por uma aba inativa. O mapa também exigia barra final na rota de criação de fluxo. O candidato consulta a aba ativa da janela do painel, filtra eventos e reconhece as variações de rota testadas. Nenhum texto literal de ausência apareceu no E2E. O relato de instalação real ainda requer comparação na conta piloto.
- Evidência local em 11/12/2026: validador sem erros, 23 testes Node, 35 verificações E2E. A navegação E2E usa eventos reais do Chromium com páginas simuladas. A execução autenticada pelo Claude permanece pendente.

## Retorno da homologação

- A captura da conta piloto confirma que **Copilot** carregou a skill do menu pelo plugin cliente e exibiu as opções. Execução na plataforma permanece pendente de confirmação.
- O painel passava valores opcionais diretamente a `replaceChildren()`, que os convertia em texto. Foram corrigidas as seções Configurar e os detalhes da sugestão, com verificação no ZIP privado.
- Quando a API de abas não fornece a URL, o painel consulta o script autorizado da aba ativa. Se não houver resposta, mostra **Contexto indisponível** com opção de repetir a leitura. As capturas não incluem a origem da aba, então a causa específica do falso negativo na instalação permanece em aberto.
