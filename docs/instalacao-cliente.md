# Instalação para clientes

Você precisa de: conta **paga** do Claude (Pro, Max, Team ou Enterprise), Google Chrome com a extensão oficial **Claude in Chrome** e acesso ao painel da Dinamize. Não precisa de GitHub nem de conhecimento técnico.

1. Entre no Claude (claude.ai ou aplicativo) com a sua conta.
2. Abra **Personalizar → Plugins → Adicionar → Adicionar marketplace**, informe `DinaGits/dinamize-copilot-dist` e instale **Dinamize Copilot**.
   - Sem essa opção: baixe o arquivo `dinamize-copilot-cliente-vX.Y.Z.zip` indicado pela Dinamize e use **Adicionar → Enviar plugin**.
3. Instale e conecte o **Claude in Chrome** (loja oficial da Anthropic).
4. Abra o painel da Dinamize já logado, abra o Claude no navegador e descreva o que quer. Pode escrever **Copilot** para ver o menu, mas não é obrigatório.
5. O Copilot pede a sua **aprovação** antes de enviar, agendar, ativar, publicar, importar, exportar ou excluir.

Teste rápido: peça "faça um diagnóstico da minha conta". Ele só lê e entrega 3 próximos passos.

Empresas (Team/Enterprise): o administrador instala o plugin para todos nas configurações da organização. A sincronização automática de marketplace exige repositório privado; para repositório público, atualize manualmente (ver `docs/atualizacao-cliente.md`).

Privacidade: o plugin só contém instruções e conhecimento. Ele não coleta dados e não tem acesso de escrita a nenhum repositório. O uso de IA acontece na sua conta Claude, com as suas permissões na Dinamize.
