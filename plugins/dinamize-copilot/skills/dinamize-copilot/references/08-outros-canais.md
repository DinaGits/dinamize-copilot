# 08 — SMS, WhatsApp e Web Push

## 1. Princípio comum
Cada canal tem identidade, elegibilidade, consentimento, mensagem, custo e política de envio próprios. O filtro de e-mail não implica automaticamente público apto a SMS ou WhatsApp. Nunca migrar uma campanha de canal sem autorização. Identifique a conta e o recurso habilitado antes de operar.

## 2. SMS — procedimento baseado no Help
O tutorial para Dinamize Mail descreve um assistente com seleção de público e campo de telefone, edição de remetente/mensagem e configuração final [D11]. Para Marketing, descubra a opção de SMS na UI; o caminho exato atual não foi validado.

1. Verifique liberação do canal, saldo/limite apresentado e campo de telefone correto na lista. Não usar campo de telefone de outra finalidade sem confirmar.
2. Crie rascunho de envio SMS, identifique título, campanha se solicitada, filtro e campo de telefone. Confira se público foi restringido.
3. Preencha conteúdo autorizado e identidade do remetente conforme controles exibidos. Verifique tamanho e segmentação de mensagem, caracteres especiais e eventuais custos indicados. Não afirmar limite fixo sem observar a codificação e regras atuais.
4. Revise links, CTA, informações de marca e saída/consentimento aplicáveis. Não incluir links sensíveis ou de origem incerta.
5. Salve sem enviar quando possível. Confira público, data/hora/fuso e estimativa de custo. Solicite aprovação antes de programar ou disparar.
6. Verifique status persistido e, após disparo real, resultados de entrega disponíveis. Se o usuário pedir respostas recebidas, procure relatório/conversa equivalente; não inventar caminho de retorno.

## 3. WhatsApp — pré-requisitos e configuração
O Help documenta integração WhatsApp Business com Meta [D12] e disparo pontual [D13]. A configuração envolve ativos empresariais, número, webhook e credenciais. Por ser sensível, a skill apenas inspeciona o estado de conexão ou prepara instruções; não cria aplicativos, não copia segredos nem altera Meta/Dinamize sem aprovação específica e operador autorizado. O fluxo de configuração Meta pode mudar; siga o tutorial vigente e UI atual. Não armazene credenciais na skill ou no chat.

### Envio pontual: roteiro
- Verificar se canal está habilitado e qual número/conta empresarial corresponde à marca. Conferir consentimento e campo de telefone. Não usar todos contatos por padrão.
- Localizar criação de envio WhatsApp, escolher lista, filtro, título e campanha opcional. Confirmar campo com números aptos.
- Selecionar template autorizado e disponível; conferir idioma, status de aprovação, categoria e variáveis. Não inventar status de aprovação. Se exigir cabeçalho de mídia, localização ou outras propriedades, preencher somente valores autorizados.
- Verificar variáveis obrigatórias e amostra de personalização sem expor dados de terceiros. Se houver campo vazio ou template rejeitado, não disparar.
- Revisar conteúdo, público apto, número, data/hora, custos exibidos, limites e status. Salvar rascunho se permitido. Aprovação antes de agendar/enviar. Verificar estado final.
- Em caso de erro, examinar mensagem e status, sem repetir envio antes de confirmar que não foi processado. Não alterar template da Meta ou token para resolver sem autorização.

## 4. Web Push — conhecimento inicial, não homologado
A categoria Web Push consta do índice do Help [D01], mas não foi obtido procedimento detalhado suficiente. Como conceito de canal, notificações dependem de autorização do navegador e configuração do site. Não confundir contato cadastrado com assinante apto. Para operar, localizar recursos na UI e registrar domínio, estado de integração, público de assinantes, título, texto, imagem/ícone e URL conforme campos efetivamente oferecidos. Conferir permissão e destino, prévia, data e custo se exibido. Não publicar ou disparar sem aprovação. Se não houver evidência do caminho ou da população, deixar como pendência. Não instalar service worker nem alterar site nesta fase.

## 5. Interações multicanal
Se o usuário pedir jornada com fallback, definir a condição real de entrada, o canal disponível, intervalo, preferência e supressão. Não transformar falta de abertura de e-mail em autorização de WhatsApp. Conferir duplicidade entre campanhas e frequência de contatos. Uma automação com múltiplos canais deve ser revisada por inteiro antes de ativar.
