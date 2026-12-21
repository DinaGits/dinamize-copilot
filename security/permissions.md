# Permissões

## Do agente (Claude)
Opera com as permissões do **usuário logado** na Dinamize, pelo Claude in Chrome oficial. Não amplia permissões, não cria usuários e não altera perfis. Sem permissão, explica o bloqueio e indica o administrador da conta ou o suporte Dinamize. Não usa credenciais internas.

## Do plugin
Somente skills e documentos (sem hooks, agentes, MCP ou executáveis). Não escreve em repositório, não envia dados a servidores, não exige Google Drive.

## Do repositório
- Fonte de verdade com PR obrigatório e CI verde; só o mantenedor faz merge e publica. Recomendado: proteção da `main`, aprovador obrigatório no ambiente `publicacao`.
- Visibilidade atual: público (ver `docs/project-status.md`). Nunca registrar credenciais, contatos, clientes reais.
- Clientes recebem o pacote sanitizado, nunca acesso ao repositório-fonte.
- O app GitHub do Claude só deve ter acesso aos repositórios necessários. A chave privada de assinatura do canal antigo não existe mais.
