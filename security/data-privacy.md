# Proteção de dados e LGPD

## Princípios
- **Minimização:** abrir só os dados de contatos necessários; relatar com contagens agregadas; nunca copiar e-mails, telefones ou nomes de consumidores para respostas, arquivos ou commits.
- **Finalidade:** dados da conta de um cliente servem só à tarefa daquele cliente.
- **Isolamento entre clientes:** nunca levar dados, listas, modelos ou resultados de uma conta para outra. Não alternar conta, lista ou usuário sem confirmação. Playbooks e conhecimento genérico podem ser reaproveitados; dados não.
- **Consentimento e supressões:** nunca reabilitar descadastrados, bloqueados, inválidos ou que denunciaram spam; não contornar opt-out; checar consentimento antes de importações e de novos canais (SMS, WhatsApp, Web Push).
- **Terceiros:** não enviar HTML, base, credenciais ou relatórios para serviços não autorizados.

## No repositório
- Proibido versionar: credenciais, tokens, cookies, chaves, exportações de contatos, prints com dados pessoais.
- Nomes de clientes e contas de teste só aparecem em arquivos internos listados em `distribution/exclude-cliente.txt`, que ficam fora do pacote do cliente.
- Antes de cada release, `scripts/validate.py` procura padrões de e-mail, tokens e chaves no conteúdo distribuível.

## Na extensão
- Permissões de host restritas a `panel.dinamize.com` e `studio.dinamize.com.br`.
- A extensão lê apenas URL e título da aba e textos de botões visíveis quando o usuário pede destaque; não lê dados de contatos, não envia nada para servidores e não guarda dados pessoais.
- Prompts copiados contêm só a tela, o módulo e o pedido. O usuário vê o texto antes de copiar.
- Armazenamento local: preferências e cache de conteúdo público (sem dados pessoais).
