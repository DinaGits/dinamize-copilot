# Regras de confirmação

## Quando pedir
Toda ação de **nível 4** (ver `execution-policy.md`) e toda ação de nível 3 sobre item em uso por automação ativa, envio agendado ou outro usuário.

## O que o pedido de aprovação deve conter
**Envio / agendamento:** conta e lista; nome do envio; público (filtro e condição) e número de aptos observado com o horário da leitura; assunto, remetente; resumo do conteúdo e links; data, hora, fuso e recorrência; se é homologação ou produção.

**Fluxo (ativação):** gatilho, envio de origem, condições, esperas, ações, regras de reentrada, alcance previsto e estado atual.

**Publicação (LP / pop-up):** site/domínio, páginas de exibição, formulário e lista de destino, data de término.

**Importação / atualização em massa / exclusão / exportação:** quantidade de registros, campos afetados, lista, consentimento, possibilidade de reversão (dizer apenas o que a interface mostra; se não souber, dizer que não sabe).

Termine com uma pergunta direta, por exemplo: "Você aprova agendar o envio X para 12/12 às 09:00?"

## O que invalida a aprovação
Mudança de conta, lista, público, conteúdo, remetente, data, condição, versão do fluxo ou risco. Data de agendamento que passou durante a operação: não reagendar sozinho nem enviar imediatamente.

## Nunca
- Escolher "Enviar agora" no lugar de "Agendar envio".
- Salvar fluxo experimental sem antes clicar **Pausar automação** (salvar = ativo).
- Ativar pop-up ou publicar LP criados em teste.
