# 07 — Relatórios, entregabilidade e qualidade de execução

## 1. Separar estados e métricas
O operador deve entender a diferença entre contato selecionado, apto, envio programado, tentativa de entrega, entrega e interação. Não apresentar seleção como entrega, nem abertura como compra. O Help relaciona históricos de atividades a visualizações, cliques e descadastros [D15]. O tutorial de ranking considera sinais de interação e qualidade [D04]. Os nomes exatos, definições e disponibilidade de cada métrica precisam ser conferidos no relatório atual.

| Conceito | Pergunta que responde | Cuidados |
|---|---|---|
| Contatos filtrados | Quantos satisfazem a regra? | Pode incluir contatos inaptos ao canal |
| Aptos | Quantos o sistema considera elegíveis para o disparo? | Prévia pode mudar antes do envio |
| Agendado | Existe programação para uma data? | Não significa disparado |
| Enviados | Quantos o relatório indica como enviados? | Não inferir entrega se não houver indicador específico |
| Entregues | Quantos têm entrega reconhecida conforme a definição da UI? | Não equivale a caixa de entrada ou leitura |
| Aberturas | Quantos eventos/contatos registraram visualização? | Pode haver bloqueio de imagens ou abertura automatizada |
| Cliques | Quantos eventos/contatos registraram clique? | Verificar se são totais ou únicos; não inferir intenção real |
| Descadastros e spam | Quantos registraram supressão ou denúncia? | Respeitar bloqueios e investigar tendência |
| Receita | Qual resultado financeiro foi atribuído/influenciado? | Depende de integração e modelo de atribuição |

## 2. Como consultar um relatório
1. Identifique conta, lista, canal, envio/campanha e intervalo. Use título único ou referência visível; cuidado com versões repetidas.
2. Abra o detalhamento do envio, relatório ou opção equivalente visível. O caminho específico não foi confirmado no Help consultado. Não clicar em reenviar, duplicar ou cancelar para acessar estatísticas.
3. Verifique status e data de atualização. Envio ainda programado não possui resultados reais. Em processamento, as métricas podem mudar.
4. Registre o nome de cada indicador, valor e unidade. Confira se a taxa usa enviados, entregues ou outro denominador. Não confunda contagem de eventos com pessoas únicas.
5. Se precisar calcular taxas, use denominador explícito. Exemplo ilustrativo: 20 contatos únicos com abertura / 100 entregues = 20%, somente se essa definição for adequada. Se denominador zero, taxa indefinida; não calcular 0% automaticamente.
6. Use comparações de campanhas semelhantes em canal, população e janela. Não compare uma mensagem recém-disparada a outra que teve uma semana de observação sem explicar a diferença.
7. Entregue achados e recomendações, sem executar novas campanhas ou alterar automações automaticamente.

## 3. Como interpretar não abertura no repique
O critério é **ausência de abertura registrada na plataforma** para o envio original. O agente não pode garantir que o destinatário nunca leu: mecanismos de privacidade e bloqueios podem distorcer o sinal. A condição não é ausência de clique. Um contato com clique, mas sem abertura registrada, ainda satisfaz a regra literal de não abertura; excluir clicadores seria uma mudança de regra que exige decisão do responsável. Não introduzir filtros adicionais silenciosamente. A implementação deve excluir não destinatários e pessoas inaptas. Se houver diferença entre enviado e recebido e o sistema não permitir distinguir, escale para Produto/CS.

Para validar após a execução futura, compare população elegível ao final da janela, quem abriu durante a espera, descadastros, repiques efetivos e duplicidades. Não usar o relatório do envio original antes de terminar a janela como fotografia definitiva. A skill não monitora autonomamente em segundo plano.

## 4. Entregabilidade antes do agendamento
- Identifique o domínio real do remetente. O Help relaciona configurações de autenticação e tracking às validações do envio [D02]. SPF autoriza origens de envio, DKIM permite verificar assinatura e CNAME pode viabilizar recursos de rastreamento/configuração; detalhes dependem da configuração exibida.
- Verifique alertas da plataforma. Não deduzir registros DNS, valores ou seletores. Se faltar configuração, informar o domínio, requisito e mensagem de erro, sem expor segredos. A alteração deve ser conduzida por pessoa autorizada seguindo instruções atuais da conta.
- Observe qualidade da base, permissão de contato, rejeições e denúncias. Não importar listas compradas ou reativar bloqueados para cumprir meta de alcance.
- Revise mensagem, links e identidade de remetente. Evite ofertas expiradas, conteúdo enganoso, assunto que prometa algo ausente, links que levem a destinos incoerentes.
- Teste em dispositivos quando disponível. Use prévia sem envio como primeiro passo; teste real exige aprovação. Pontuação antispam não garante caixa de entrada.
- Preserve velocidade e parâmetros recomendados pela plataforma quando adequados. O horário agendado é início previsto, não promessa de entrega simultânea a toda a base.

## 5. Outros relatórios e inteligência de compra
Receita direta e influenciada, RFM, comportamento de compra, Web Push e relatórios avançados são frentes de aprofundamento. Não usar definições externas como se fossem fórmulas oficiais da Dinamize. Ao encontrar um painel, documente filtros, período, timezone, atribuição, deduplicação, unidade monetária, integração, atualização e tooltip de cada métrica. Se não houver definição, rotular o indicador conforme a UI e solicitar esclarecimento. Não inventar fórmula de RFM, janela de influência ou cálculo de receita.
