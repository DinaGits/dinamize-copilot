# Proteção de dados e LGPD

## Princípios
- **Minimização:** abrir só os dados de contatos necessários; relatar com contagens agregadas; nunca copiar e-mails, telefones ou nomes de consumidores para respostas, arquivos ou commits.
- **Finalidade:** dados da conta de um cliente servem só à tarefa daquele cliente.
- **Isolamento entre clientes:** nunca levar dados, listas, modelos ou resultados de uma conta para outra. Não alternar conta, lista ou usuário sem confirmação. Playbooks e conhecimento genérico podem ser reaproveitados; dados não.
- **Consentimento e supressões:** nunca reabilitar descadastrados, bloqueados, inválidos ou que denunciaram spam; não contornar opt-out; checar consentimento antes de importações e de novos canais (SMS, WhatsApp, Web Push).
- **Terceiros:** não enviar HTML, base, credenciais ou relatórios para serviços não autorizados.

## No repositório
- Proibido versionar: credenciais, tokens, cookies, chaves, exportações de contatos, prints com dados pessoais.
- Nomes de clientes e contas de teste só em arquivos internos; todo termo interno novo entra em `distribution/sanitize-cliente.json`, e o pipeline falha se algum chegar ao pacote do cliente.
- Registros de treinamento: sem transcrições, dados pessoais, credenciais ou dados confidenciais de clientes.

## No plugin
Sem coleta de dados, sem telemetria e sem escrita remota. O uso de IA ocorre na conta Claude do cliente, que responde por suas configurações de privacidade.
