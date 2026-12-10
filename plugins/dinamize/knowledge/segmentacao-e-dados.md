# Segmentação e dados do contato

## Modelos de segmentação [VP]
Modelo em branco · Recompra (novidade) · Propensão à compra (novidade) · Engajados · Visualizaram algum envio · Clicaram na URL · Informações do registro · Últimos contatos cadastrados.

## Modal "Nova regra" — três abas [VP]
Checkbox geral: **Apenas aptos a receber e-mail**.

### a) Pelo comportamento dos contatos da lista
Participaram · Não participaram · Visualizaram · Não visualizaram · Clicaram · Não clicaram · Clicaram em uma URL · Não clicaram em uma URL · Foram importados · Não foram importados · Converteram (escolhe a conversão) · **Temperatura** (quentes/mornos/frios) · **Eventos** (exige eventos registrados na lista) · **Matriz RFM** (grade de 11 grupos).
- Escopos de "Participaram": campanha específica, envio específico, período específico, quantidade específica, quantidade em período.
- "Não visualizaram": campanha/envio/período específico ou "nenhum envio"; checkbox "Considerar apenas contatos que participaram da regra selecionada" (marcado por padrão).
- Grupos RFM: Campeões, VIPs, Não perder, Em risco, Precisam de atenção, Potenciais, Promissores, Recentes, Prestes a dormir, Hibernando, Perdidos.

### b) A partir dos dados de seu registro
E-mail, Marcadores, Nome, Data de aniversário, Estado, Idade, Gênero, Média de recompra, Data da primeira compra, Última interação com e-mails, Horário abertura e-mail, Período abertura, Quantidade de pedidos, Total gasto, Dias da última compra, Data da última compra, Ticket médio, Classificação RFM, Acessos ao site, Data primeiro acesso ao site, Último acesso ao site, Data da inclusão, Estágio, Score atual, Score acumulado. (Campos de compra só têm valor com captura de pedidos ativa — PV.)

### c) A partir de um filtro pré-definido
Filtros salvos e **Divisão da base em partes iguais** (útil para teste A/B manual; desabilitada em listas pequenas) [VP].

## Temperatura [DO 4000187664 + VP]
Quentes = visualizaram ≥1 e-mail nos últimos 90 dias · Mornos = 91–180 dias · Frios = mais de 180 dias. Contato novo nasce frio até interagir. Disponível em Segmentações e no passo Público do envio ("Segmentar por temperatura"). Não recalcular manualmente.

## Matriz RFM [VP]
Configuração por lista: Fonte dos dados = Histórico de eventos (recomendado); ticket médio; Recência (ex.: "Compras mensais por maior período", faixas 30/60/90/120/180); Frequência "Constante" (1–5); Monetário "Grande variabilidade no ticket" (10/40/100/200/400%). Após salvar: "Ação efetuada com sucesso" e status calculando. Sem eventos de compra a matriz fica vazia (PV).

## Score [VP]
Lista de configurações com pontuação e botão "Nova configuração". Usar Score atual/acumulado como critério de segmentação.

## Conversões [VP]
Lista contatos vindos de formulários/integrações com status Confirmação recebida, Informações atualizadas, Aguardando double opt-in, Erro. Linhas "Negado – E-mail inválido" indicam problema de qualidade na captação → recomendar validação no formulário.

## Propensão à compra [DO blog oficial]
Critérios: navegação (qualquer página ou URLs específicas), período sem compras, base inteira ou segmento. Requer lead tracking + histórico de pedidos.

## Campos da lista e agrupadores (validado em 10/12/2026, sessão 9)
Fonte de tipos: help Dinamize, artigos "Tipos de campos da lista de contatos" (4000109481) e "Criação de campos" (4000078897). A página do help é renderizada por JS; os detalhes vieram dos trechos de busca e do próprio modal da plataforma.

| Tipo | Uso / limite (help + modal) |
|---|---|
| Texto simples | até 80 caracteres; segmentação em até 5 campos |
| Texto múltiplas linhas | até 65.535 caracteres |
| Telefone | telefones |
| Numérico | só números, até 9 caracteres; aviso "não usar para telefone ou documentos" (exige Confirmar ao salvar) |
| Decimal | números com ponto ou vírgula, até 14 caracteres |
| Data | data |
| Data e hora | data seguida de horário |
| Lista de valores únicos | até 80 caracteres por valor; até 10.000 valores |
| Lista de valores múltiplos | até 80 caracteres por valor; até 256 valores; tem "Limite de valores" (padrão 64) |

- O tipo do campo **não pode ser editado** depois de criado.
- Caminho: Contatos > Listas > engrenagem da lista > PRINCIPAL > CAMPOS DA LISTA. Botões "Adicionar agrupador" e "Adicionar campo".
- Agrupador: modal com "Título do agrupador" > Salvar > Fechar.
- Campo: Título, Tipo (dropdown customizado: abrir, rolar a lista, clicar na opção por coordenada; clicar por ref não seleciona), Obrigatório Não/Sim, Agrupamento Sim > "Defina o agrupador" (rolar o modal para ver). Conferir com zoom antes de Salvar. Sucesso: "Ação efetuada com sucesso" > Fechar.
- Cuidado: o modal de aviso do Numérico abre sobre o formulário; não digitar nada até Confirmar.
- A lista já pode ter campos com o mesmo nome (ex.: "Data da primeira compra", "Quantidade de pedidos"). Usar prefixo TREINAMENTO_ em testes para não confundir com os de produção.
- Campos criados só aparecem com dados se houver captura de compras/importação que os preencha.

## Importação de contatos por arquivo (validado em 10/12/2026, sessão 11)
- Contatos > Importar abre "Seleção de Lista": localizar a lista (find + scroll_to), clicar e "Selecionar lista". URL: `#!/mkt/contact/import/<id>`.
- Passo 1 ORIGEM: "Upload de arquivo" (CSV, XLS, XLSX, TXT até 30 MB) > Enviar > Próximo passo.
- Passo 2 ESTRUTURA: mapeia cabeçalhos para campos automaticamente quando os nomes batem. Engrenagem por coluna: Data (formato DD/MM/AAAA + Confirmar), Decimal (separador ","), Lista múltipla (separador ";", valores desconhecidos Incluir/Ignorar, regra Incremental). "Atualização de dados": Sempre / Nunca / Nunca se vazio no arquivo / Apenas se vazio no sistema / Ignorar este campo. Cuidado: "Adicionar coluna" cria uma linha vazia "Conteúdo A" — remover pela lixeira da linha.
- Passo 3 IDENTIFICAÇÃO: "Crie um novo marcador" + Adicionar, ou "Marcadores já criados".
- Atenção: "Próximo passo" no passo 3 **inicia a importação na hora** (sem tela de resumo). Vai para Histórico de importações (`#!/mkt/contact/import-list/<id>`), status Finalizado e nº de contatos.
- Antes de criar campo novo, conferir se a coluna já mapeou para um campo existente (no teste, os 7 dados mapearam sem campo novo).

## Construtor de segmentação — detalhes de interface (validado em 10/12/2026, sessão 11)
- Segmentações > Modelo em branco > Selecionar (`#!/mkt/contact/segmentation-new/<id>`). "Adicionar nova regra" abre o modal de 3 abas.
- Dados do registro: campo (select nativo, form_input funciona) + operador (dropdown customizado, clicar) + valor.
  - Texto/lista (ex.: Estado): contém algum, não contém algum, contém todos, não contém todos, exatamente, preenchido, vazio.
  - Numérico (ex.: Quantidade de pedidos): só igual a, diferente de, maior igual a, menor igual a (**sem "vazio"**). Para "nunca compraram", usar um campo Data de compra com operador **vazio**.
  - Data: grupos Data específica (igual, diferente, preenchido, vazio, maior/menor igual), Data variável (igual, diferente, maior/menor igual + "N dias atrás"/"daqui a N dias"), Aniversário. Valores de "dias atrás" vão em degraus: **não existe 365**; os mais próximos são 360 e 390. "Mais de 1 ano" → menor igual a 390 dias atrás (ou 360, informando a diferença).
- Comportamento: Participaram / Não participaram / Visualizaram / Não visualizaram / Clicaram / Não clicaram / Clicaram em URL / Foram importados / Converteram / Temperatura / Eventos. Subopções: campanha específica, envio específico, período específico (intervalo entre datas ou "Entre hoje e N dia(s) atrás" — digitar N no campo de texto), quantidade específica. "Não visualizaram nenhum envio" tem o check "Considerar apenas contatos que participaram da regra selecionada" (padrão marcado).
- Combinar: menu do bloco > Combinar > marcar os blocos (mesma coluna) > operador E/OU > nome > Combinar. O filtro combinado **já fica salvo** na lista de segmentações com esse nome (não precisa "Salvar regra"). Regra única: menu > Salvar regra > nome > Salvar.
- Contagem: botão "calcular" no bloco ou "Calcular" na lista de segmentações.
