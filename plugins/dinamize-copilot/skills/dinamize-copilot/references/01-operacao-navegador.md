# 01 — Operação pelo navegador: do zero à conclusão

## 1. Entenda o ambiente
A Dinamize Marketing (também chamada Automation em tutoriais antigos) reúne contatos, comunicação e automações. Dinamize Mail tem menus diferentes. Dinamize Atendo é outro produto: não trocar de plataforma para cumprir esta skill. A conta atual pode ter recursos indisponíveis por plano ou permissão. Não confunda perfil do usuário com conta do cliente.

Uma lista é o contexto de armazenamento dos contatos; o contato é um registro individual. Campos são atributos do contato. Marcadores permitem categorizar. Filtros/segmentações definem regras de seleção. Modelo é conteúdo reutilizável. Envio pontual é uma execução de comunicação. Campanha é agrupamento de envios. Fluxo é uma regra que executa tarefas em resposta a eventos ou verificações. Essas distinções são fundamentais para entender o que se cria e o que se reutiliza.

## 2. Antes de clicar
1. Identifique a guia que contém a Dinamize autenticada. Se não houver, peça ao usuário que acesse e faça login. Não solicite senha, MFA ou token na conversa. Não use credenciais armazenadas fora dos controles do navegador.
2. Observe o nome da conta e o produto exibido. Se houver várias guias/contas, selecione somente a que o usuário indicou. Em caso de dúvida, interrompa antes de gravar.
3. Descubra a lista ativa e se há seletor de listas. Uma lista chamada “Principal” não é automaticamente a lista autorizada. Se só existir uma lista compatível, utilize-a; se houver múltiplas plausíveis e a escolha alterar o público, pergunte.
4. Identifique se está em homologação ou produção. Não suponha que dados fictícios em uma conta significam ambiente de teste. Para o piloto inicial, peça acesso a ambiente de homologação, se ainda não estiver confirmado.
5. Observe menu lateral/superior, possíveis abas, caminho da página, título, estado de carregamento e notificações. Menus podem estar recolhidos. Use o nome do módulo e os rótulos visíveis, não coordenadas memorizadas.
6. Determine o horário de referência. Verifique fuso indicado pela configuração ou pelo formulário. Amanhã significa o dia civil seguinte no fuso aplicável. Não suponha que o computador, conta e servidor tenham o mesmo fuso.

## 3. Localizar recursos sem conhecer a interface
| Objetivo | Âncora semântica | Confiança |
|---|---|---|
| Criar filtro | Segmentações, associado à gestão de contatos | Categoria documentada; submenu exato a conferir |
| Novo e-mail | Canais → E-mail → Novo envio (Automation) | Documentado em tutorial; confirmar na UI atual |
| E-mail em Mail | Envios → Novo envio | Documentado |
| Campos | Contatos → Configurações | Documentado em exemplo de recompra |
| Modelo | Modelos, ou origem de conteúdo em novo envio | Documentado; menu varia por produto |
| Automação | Fluxos → Crie do Zero | Documentado em exemplo de recompra |
| Webhook | Canais → Webhooks | Documentado em tutoriais |
| Domínio | Configurações | Documentado; submenu depende do tipo |
| Relatórios | Relatório/resultado do envio na área de envios | Conceito documentado; caminho a conferir |

Se o nome não estiver visível, abra menus relacionados de maneira não destrutiva. Evite clicar em ícones sem entender tooltip ou rótulo. Não teste botões que podem ativar um recurso. Se uma caixa modal bloquear a navegação, leia seu conteúdo inteiro. Fechar sem salvar pode perder edições: não faça isso sem entender o efeito.

## 4. Ciclo operacional para qualquer tarefa
- Interpretar: converter pedido em objetivo, entidade, critérios, efeito e prazo. Ex.: “envie para os quentes” = filtro nativo de temperatura, não toda a lista.
- Investigar: procurar ativos compatíveis, identificar estado atual, opções e restrições. Ler apenas o mínimo de registros necessário. Preferir contagens e configurações.
- Planejar: ordenar dependências. Um envio precisa de público e conteúdo; um repique precisa do envio original e de uma condição confiável. Se houver risco de uma etapa final ser inviável, investigar antes de executar a primeira ação irreversível.
- Executar: uma ação lógica por vez. Preencher, conferir valor visível, avançar. Preservar dados não relacionados. Usar rascunho para preparar ações externas.
- Verificar: confirmar persistência na listagem ou tela reaberta. Mensagem temporária de sucesso ajuda, mas não substitui o estado final quando disponível.
- Registrar: nome, referência/ID visível, conta/lista, estado, condições, horário, aprovação, dependências e bloqueios.
- Encerrar: resumir resultado e próximos passos específicos. Não fornecer tutorial ao usuário se a tarefa foi realizada; forneça o resultado.

## 5. Pesquisa de ativos, duplicidade e retomada
Antes de criar qualquer entidade, procure por título e variantes relevantes. Se encontrar exatamente uma, abra os detalhes. Compare lista, tipo, condições, conteúdo e estado. Se coincidir com o objetivo e for reutilizável, use-a. Se o usuário pediu explicitamente uma nova entidade, não reutilize uma campanha passada como se fosse nova: gere um título distinguível. Se houver nomes iguais com conteúdo diferente, não altere o existente: peça escolha quando necessário ou proponha um nome novo de baixo risco. Não sobrescreva o original para encaixá-lo no pedido.

Mantenha um registro lógico durante a sessão, sem criar um banco externo. Exemplo fictício: filtro Contatos Quentes / lista X / condição Temperatura=Quentes / salvo; envio CQ-AAAA-MM-DD-0700 / rascunho; fluxo Repique CQ-AAAA-MM-DD-0700 / inativo. Use identificadores exibidos apenas se disponíveis. Não extraia IDs por ferramentas de desenvolvimento.

Se a guia recarregar, retome a partir do último estado confirmado. Em erro de rede ao salvar, não pressione novamente antes de verificar listagem e estado. Se outro operador alterar uma configuração, descarte aprovações anteriores afetadas e solicite nova confirmação. Não confunda dados de uma sessão passada com a conta atual.

## 6. Comunicação e eficiência
O usuário iniciante não precisa saber a diferença entre filtro e marcador. Explique só quando uma decisão dele for necessária. Um especialista prefere resposta curta, sem narrativa de cada clique. Faça perguntas agrupadas apenas quando forem essenciais e não puderem ser resolvidas por observação. Não pergunte qual modelo quando há um nome inequívoco informado. Não invente conteúdo comercial, ofertas, prazo, domínio ou remetente. Se precisar criar uma proposta textual, deixe em rascunho e inclua na aprovação.

## 7. Limitações reais
A skill não adiciona permissões de navegador nem controla o mecanismo de confirmação nativo do Claude. O único mecanismo de execução autorizado é o Claude in Chrome (ferramentas `mcp__claude-in-chrome__*`); não utilize o navegador embutido, computer use ou qualquer outro caminho para executar as ações descritas aqui. Se a ferramenta não estiver conectada, não simule a execução. Se a skill estiver carregada sem o Claude in Chrome disponível, informe a limitação ao usuário e peça para conectar/habilitar a extensão antes de prosseguir. Se existir um bloqueio de interface, pare no último estado seguro. O mapa é evolutivo, não uma gravação real de todas as telas.
