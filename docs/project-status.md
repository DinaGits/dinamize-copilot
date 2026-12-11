# Estado técnico

Base do PR #1: `feat/etapa2-distribuicao` em `2e11c99`. Continuidade: `codex/produto-comercial`.

- O plugin fornece o conhecimento operacional na conta Claude do cliente. Claude in Chrome usa a sessão Dinamize do cliente para operar. O painel lateral sugere tarefas e prepara pedidos.
- O canal assinado distribui JSON e metadados. O Chrome instala o código da extensão pelo ZIP ou pela loja. O PR #1 registra a evidência da v0.2.0 no [relatório de testes](test-report.md).
- A jornada de comando agora orienta a transferência para Claude in Chrome, oferece recuperação de falha da área de transferência e dá acesso à configuração. Pedidos gerados usam nomes cadastrados de produto, módulo e tela, sem rota da aba. A abertura do chat informa o envio do pedido pela URL.
- Próximos passos desta branch: automatizar E2E com chave descartável, corrigir o fluxo de rascunho de release e preparar os roteiros de loja e homologação.
