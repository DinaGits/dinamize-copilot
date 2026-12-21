# Fluxos de automação

## Modelos [VP]
Crie do zero · Boas-vindas · Aniversário · Conversão · Carrinho abandonado · Produto visitado · Produtos de interesse · Recompra.

## Gatilhos de "Crie do zero" [VP + DO 4000110766]
| Gatilho | Uso |
|---|---|
| Entrada de novos contatos | Boas-vindas, onboarding |
| Comportamento do contato | Repique, reengajamento por envio |
| Verificação diária | Datas: aniversário, recompra, inatividade |
| Atualização no contato | Mudança de campo/estágio |
| Navegação no site | Carrinho, produto visitado, compra (exige lead tracking) |
| Conversão de contatos | Formulário/integração específica |

Vários gatilhos por fluxo são permitidos [DO]. Fluxo não é retroativo [DO].

### Comportamento do contato [VP]
Ações: Visualizaram, Clicaram, Clicaram em uma URL, Não visualizaram, Não clicaram, Não clicaram em uma URL, Descadastraram, Não interagiram × Um envio pontual específico / Um envio de automação específico / Uma campanha específica / Qualquer um de meus envios. Escopo: todos os contatos da base ou "Segmentar contatos".

**Achado-chave (VP, 10/12/2026):** com "Não visualizaram", a opção aparece como "Um envio pontual específico(Não enviados)" e lista só envios ainda **não disparados**. Um envio já enviado não aparece ali (mas aparece em "Visualizaram"). Logo, **o repique por não abertura precisa ser montado antes do disparo do envio original** (agendar original → criar fluxo → selecionar o original agendado).

### Verificação diária [VP]
Campos de data: Data de aniversário, Data da primeira compra, Última interação com e-mails, Horário abertura e-mail, Data da última compra, Data primeiro acesso ao site, Último acesso ao site. Operadores: igual a, diferente de, maior igual a, menor igual a, Mês, Dia e Mês. Valores: hoje, ontem, amanhã, N dias atrás / daqui a N dias (até 1800). Horário em passos de 30 min ("Às 00:00").

## Tarefas ("O que fazer") [VP]
Enviar e-mail · Atualizar dados · Enviar SMS · Enviar WhatsApp · Enviar webhook. (Help cita também push notification — PE na conta testada.)

## Opções do fluxo [VP]
Não executar aos finais de semana · Limitar execução a um intervalo de horário · Parar de executar após data. Essas limitações não se aplicam ao gatilho Verificação diária. Botões: Adicionar novo gatilho, **Pausar automação**, **Salvar automação**.

## Regras de segurança do fluxo
- Salvar = ativo [DO]. Para rascunho: Pausar → Salvar [VP].
- Sair sem salvar mostra "As alterações da automação serão perdidas" (Cancelar/Confirmar) [VP].
- Carrinho/produto recomendado criados antes de 04/12/2023 devem ser inativados ao ativar a nova captura de compras [DO 4000200320] — só com aprovação.

## Receita oficial de recompra [DO 4000119892]
1. Criar campo Data "Data da última compra" (Contatos > Configurações).
2. Fluxo do zero → Navegação no site → "Navegação específica – Lead Tracking" → disparar quando a URL contiver o texto da página de pedido concluído (ex.: `/order-received/`), testando a URL.
3. Tarefa Atualizar dados → alterar campo → data dinâmica Hoje.
4. Segundo gatilho Verificação diária em Data da última compra = N dias atrás → Enviar e-mail.

## Captura de compras [DO 4000200320]
Pré-requisitos: script base no site + Google Analytics vinculado. Ativar em Configurações > Integração > Sites > Configurar Lead tracking → "Monitorar atividades de interesses e compras de produtos" = Sim. Depois: Navegação no site → "Compra realizada" → Atualizar dados (ex.: campo decimal "Total em compras" incrementado) ou "Registrar venda" (estágio CLIENTE + valor). Nem toda loja expõe valor e categoria.

## Repique executado ponta a ponta na montagem (10/12/2026, sessão 2) [VP]
1. Envio `TREINAMENTO_Repique original boas-vindas` agendado para 11/12/2026 11:16 (lista Vinicius, 5 contatos) → "Envio agendado com sucesso".
2. Fluxo `TREINAMENTO_Repique nao abriu boas-vindas`: Comportamento do contato → Não visualizaram → "Um envio pontual específico(Não enviados)" → o envio agendado aparece na busca e foi selecionado.
3. Após o gatilho surge a etapa de **espera** (padrão "Após 1 hora"); opções: 15 min, 30 min, 1 h, 1h30, 3/4/6/8/12/16 h, 1–7 dias, 10, 14, 20, 21, 28, 30, 45, 60, 90, 180 dias. Usado: Após 2 dias.
4. Tarefa Enviar e-mail abre "Seleção de e-mail" (Selecione e-mail existente | Opções: Criar novo / Editar). "Criar novo" leva ao envio incremental (etapas Edição, Validações, Configurações — inclui "Tempo de renovação de Relatórios") e volta ao fluxo com o e-mail já selecionado.
5. Pausar automação → confirmação "Tem certeza que deseja pausar todas as tarefas?" → tarefas mostram "Tarefa pausada" e o botão vira "Ativar automação" → Salvar automação → "Automação salva com sucesso". Lista de fluxos mostra **Pausado**.
Pendente: observar o comportamento após o disparo de 11/12 (fluxo precisa estar ativo para o repique sair).

## Modelo "Conversão" por formulário (10/12/2026) [VP]
Fluxos → Seleção de Lista → Conversão → tipo Formulários → "Um formulário específico" (lista "nome - Pop-up/Landing Page - data") → o modelo vai direto para "Novo envio" (e-mail de automação) → volta ao fluxo (Imediatamente → Enviar e-mail). O fluxo nasce com o nome "Conversão"; para renomear: Ação → Editar → nome no topo da caixa ("Automação sem nome") → Salvar automação (o estado Pausado é mantido). Passo a passo: `knowledge/procedimentos/popups-cupom-fluxo-conversao.md`.
