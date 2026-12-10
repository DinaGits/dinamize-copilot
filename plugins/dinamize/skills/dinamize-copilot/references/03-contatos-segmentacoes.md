# 03 — Contatos, campos, marcadores, importação e segmentação

## 1. Modelo mental do iniciante
Não trate lista, contato, marcador e segmento como sinônimos. Lista define contexto de dados. Contato guarda atributos. Marcador é categoria atribuída ao contato. Filtro salva uma regra de seleção. Importação é uma operação que cadastra ou modifica registros. Um público de envio é o conjunto que o sistema seleciona e considera apto ao canal. Contagem da base, contagem do filtro e público apto podem ser diferentes.

A documentação de ranking descreve pontuação influenciada por interações e sinais de qualidade [D04]. Ela não fornece aqui fórmula oficial de temperatura. O responsável do piloto definiu que o critério é a opção nativa **Temperatura → Quentes**. Não derive temperatura por conta própria.

## 2. Consultar a base sem alterar
Localize a área de Contatos ou Lista de Contatos. Confirme qual lista está ativa. Se houver contador geral, registre-o com o contexto. Se houver busca ou filtro aplicado, limpe-o apenas para consulta, sem editar filtros salvos. Distinga total de registros, total filtrado e total apto. Não some totais de listas diferentes como contatos únicos sem uma definição de deduplicação. Se o contador estiver indisponível, declare isso; não estime por páginas.

Para localizar um contato específico, use o identificador autorizado pelo usuário, por exemplo e-mail. Se aparecer mais de um registro, confira a lista e a identidade antes de editar. Não liste todos os resultados individuais se basta informar a quantidade. Para cadastrar/editar, confirme origem dos dados, campos obrigatórios, consentimento, tipo de valor e efeitos em fluxos ativos. Grave apenas os valores autorizados e confira o registro reaberto. Se cadastro puder acionar automações, classifique como ação sensível.

## 3. Campos personalizados
O tutorial de campos descreve criação pela configuração da lista e tipos que influenciam filtros e fluxos [D03]. Um campo deve ter propósito definido antes da criação. Exemplos de escolhas: texto para informação textual; data para data de última compra; opção única para uma categoria exclusiva; múltiplos valores para categorias que coexistem. Confira os tipos efetivamente disponíveis na interface. Telefone requer formato compatível com o campo; não deduza DDI se o país for desconhecido.

Procedimento proposto: abrir configuração de Contatos; procurar campo equivalente; comparar tipo e propósito; se não houver, preparar nome descritivo e tipo compatível; conferir se pode ser usado em segmentação; salvar somente se autorizado e sem efeito externo; validar que aparece no formulário de contato e no editor de filtros. Nunca mudar o tipo de campo em uso sem avaliar consequências. Não criar outro campo “Data da última compra” se já existe um equivalente integrado.

Marcadores: use para categorias ou origem. Antes de criar um valor, procure grafias e duplicidades. Não atribua marcador em massa sem aprovação: pode desencadear fluxos. Não crie marcador “Quentes” para substituir a classificação nativa. Um marcador é dado gravado; temperatura é critério de classificação da plataforma.

## 4. Criar uma segmentação genérica
O índice do Help contém a categoria Segmentações, mas o tutorial específico de criação de filtro não retornou corpo consultável [D05]. Os passos a seguir são um protocolo de reconhecimento, **não um mapa de cliques homologado**.

1. Identifique a lista e acesse a área de Segmentações pelos menus visíveis de contatos.
2. Inspecione listagem, ações de criação, edição e consulta. Procure o nome desejado antes de criar. Se existir, veja as regras sem modificá-las.
3. Localize a ação que cria um novo filtro/segmento; confirme que não é um cadastro de contato ou um envio.
4. Selecione a lista se solicitada. Escolha o nome interno; prefira título que permita entender público e propósito.
5. Localize o seletor de critérios. Verifique as categorias disponíveis, campo, operador e valor. Alguns critérios podem oferecer múltiplos valores, datas ou condições relacionadas a envios. Não invente operadores que não aparecem.
6. Se houver várias condições, confira a relação E/OU e os agrupamentos. E restringe à interseção; OU admite quem satisfaz ao menos uma condição. Ex.: (A OU B) E C não equivale a A OU (B E C). Use a prévia e leia o agrupamento antes de salvar.
7. Se houver prévia/contador, consulte. Se não houver, grave somente se a regra estiver correta e a gravação não acionar nada; verifique pelo editor reaberto. Não use uma exportação para contar se existe alternativa na tela.
8. Salve como nova entidade; confira se ela aparece na listagem com nome e regras. Reabra e verifique a lista. Registre o identificador visível, se existir, ou nome único + lista.
9. Antes de utilizar o filtro em um envio, confira se está selecionado no próprio editor de envio e se o sistema apresenta quantidade apta. Não confunda prévia com entrega efetiva.

## 5. Procedimento exato em intenção — Contatos Quentes
Entrada: conta de homologação confirmada, lista correta, nome operacional Contatos Quentes.

- Procure filtro de mesmo nome. Se for da lista correta e contiver exclusivamente a classificação nativa Quentes (mais restrições obrigatórias intrínsecas da plataforma, se houver), reutilize. Se estiver incompatível, não altere um filtro possivelmente usado em outras campanhas. Crie um nome alternativo inequívoco, registre e use esse filtro novo.
- No editor de segmentação, encontre a categoria **Temperatura**. Selecione **Quentes**. Se houver operador, use o que representa correspondência à classificação escolhida. Não acrescente Morno, Frio, dias de engajamento, score, clique, compra ou qualquer janela temporal adicional.
- Se a tela oferecer Temperatura apenas dentro do assistente de envio e não na segmentação salva, isso não satisfaz o piloto. Procure o recurso de filtro salvo; se não existir, sinalize bloqueio, não use o atalho como substituto.
- Verifique resumo da condição; se houver opções E/OU ou linhas extras, confirme ausência de critérios adicionados por engano.
- Salve. Reabra o filtro. Confirme que Quentes continua selecionado. Anote o total observado, sem inventar quantidade. Se o total for zero, o filtro ainda pode estar correto, mas não agende disparo vazio nem amplie critérios sem autorização.
- A seleção na etapa do envio deverá usar o filtro salvo (e não o seletor avulso de temperatura), conforme requisito do piloto.

## 6. Importar contatos — procedimento conservador
A importação em lote é distinta de cadastro unitário [D15, D16]. A categoria e o recurso de upload de planilha constam do índice; a tela exata do importador ainda exige homologação. Não use API neste projeto.

Antes de abrir importador: confirme arquivo, origem lícita, conta/lista de destino e finalidade. Identifique cabeçalhos e campos; verifique formato de e-mail, datas, telefones, separadores, campos obrigatórios e duplicidades. Não corrija valores ambiguamente nem descarte colunas silenciosamente. Defina com o usuário a política de novos registros/atualização de existentes e tratamento de vazios. Não suponha que “atualizar” significa mesclar marcadores sem sobrescrever; confira a opção exibida.

Na tela: selecione arquivo autorizado, valide cabeçalho e mapeamento de cada coluna, confirme se os campos existentes têm tipo correto, escolha marcador de origem somente se autorizado. Revise exemplos de dados, política de atualização e efeitos em automações. Solicite aprovação para iniciar importação. Após confirmar, verifique status e contagens de aceitos, rejeitados, atualizados e demais métricas que a interface apresentar. Se processamento assíncrono, informe estado atual; não diga que terminou até verificar. Reimportar após falha pode duplicar alterações: antes, confirme o que foi efetivamente processado.

## 7. Critérios de aceite
Filtro salvo, lista certa, condição nativa correta, nenhum critério extra, entidade reutilizável no assistente de e-mail, contagem observada ou indisponibilidade explicitada, nenhuma alteração de contatos necessária. Teste negativos: nome duplicado, lista incorreta, zero contatos, temperatura inexistente e ausência de permissão. Fontes: D01, D02, D03, D04, D05, D15, D16. Referências em 13.
