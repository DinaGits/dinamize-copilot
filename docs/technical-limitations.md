# Limitações técnicas e alternativas adotadas (10/12/2026)

| # | Limitação | Alternativa implementada | O que destrava |
|---|---|---|---|
| T1 | Não existe interface oficial para uma extensão de terceiros enviar comandos autenticados ao Claude ou ao Claude in Chrome | Prompt contextual preparado no painel → copiar → abrir `claude.ai/new` (ou colar no painel do Claude in Chrome). Não se usa parâmetro de URL não documentado, cookies nem endpoints privados | Uma API oficial da Anthropic para isso |
| T2 | A assinatura do Claude não é credencial de API | A extensão não chama IA; o cliente usa a própria conta | — |
| T3 | Repositório privado não pode servir conteúdo à extensão sem token, e token não pode ir na extensão | Conteúdo embutido em cada versão da extensão; mecanismo de atualização remota (só JSON + SHA-256) pronto e desativado (`data/content-config.json`) | Aprovar um host público só com conteúdo do cliente (ex.: GitHub Pages de um repo público `dinamize-copilot-content`, ou CDN da Dinamize) e adicioná-lo em `host_permissions` |
| T4 | Extensão não publicada na Chrome Web Store | Instalação "Carregar sem compactação" a partir do zip | Conta de desenvolvedor Chrome Web Store da Dinamize, política de privacidade pública e autorização para publicar |
| T5 | Não há seletores CSS validados da Dinamize | Destaque por texto do botão (ex.: "Pausar automação"), marcado como experimental quando `PE` | Mapear seletores estáveis em sessão guiada |
| T6 | Rota do editor de pop-ups, Dinamize Atendo e CRM de Vendas não estão mapeados | Comando "Dúvida sobre o Atendo" responde com documentação oficial e sinaliza `PE`; pop-up cai na tela genérica | Sessões de treinamento dedicadas |
| T7 | Plugin escrito para o time interno de CS (persona do mantenedor na skill de pop-up, memória no Google Drive `AGENTE_DINAMIZE`) | Pacote do cliente funciona sem o Drive (as skills já preveem isso); arquivos internos fora do pacote | Revisão editorial das skills para o cliente final (planejada para v0.2.0) |
| T8 | Operação não homologada em conta real de cliente | Tudo validado só em conta de teste; níveis de evidência explícitos | Piloto com 1–3 clientes |
| T9 | Conta GitHub sem organização | Repositório em `DinaGits` (privado) | Transferir para a organização Dinamize quando existir |
| T10 | Envio de arquivos ao GitHub exige o GitHub conectado ao Claude (o painel do Chrome não envia arquivos gerados) | Commits feitos via git após a conexão | — |
| T11 | Disponibilidade de plugins no plano Free não confirmada | Documentado como indisponível | Confirmar em support.claude.com |
| T12 | A extensão não foi testada dentro do painel real da Dinamize com tráfego de cliente | Testes automáticos de rotas, prompts e manifesto; teste de carregamento em Chromium | Teste manual no painel (checklist em `maintenance.md`) |

## Situação na etapa 2 (11/12/2026)

| # | Situação | Detalhe |
|---|---|---|
| T1 | [ATUALIZADO em 11/12/2026] Parcialmente resolvido | `https://claude.ai/new?q=` preenche o pedido sem enviar (verificado na prática em 11/12/2026). Botão "Abrir no Claude (nova aba)". Continua sem API oficial para abrir o painel do Claude in Chrome ou selecionar skill. Ver `docs/compatibility.md`. |
| T3 | [SUBSTITUÍDO por `docs/distribution.md`] | Canal público assinado (`dinamize-copilot-dist` + GitHub Pages). Não precisa de `host_permissions`: GitHub Pages responde com CORS aberto. Assinatura ECDSA além do SHA-256. Ativo quando o repositório público for criado (depende de autorização). |
| T4 | Pendente de autorização | Chrome Web Store: US$ 5 únicos; publicar como "não listado". Política de privacidade: usar a seção de privacidade da página de instalação. |
| T7 | Resolvido no pacote do cliente | `distribution/sanitize-cliente.json` + overlay de memória opcional. Repositório e pacote interno intactos. |
| T11 | [ATUALIZADO] | Plugins e Claude in Chrome exigem plano pago (documentação oficial). |
| T13 | Novo | Plugins instalados por zip não se atualizam sozinhos; os do marketplace exigem clicar em Atualizar. Mitigação: aviso na extensão + "Versão mínima do plugin" em cada pedido, checada pela skill de entrada. |
| T14 | Novo | Segundo a documentação do Cowork, plugins não são usados no Chat do claude.ai. No painel do Claude in Chrome as skills do plugin aparecem (verificado em 11/12/2026). Confirmar no piloto com conta de cliente. |
| T15 | Novo | Telas reais da Dinamize não foram percorridas pela extensão nesta etapa porque o navegador não estava logado na conta de teste (a senha só pode ser digitada pelo usuário). Rotas testadas com páginas simuladas. |
| T16 | Novo | A chave privada do canal é um segredo crítico. Rotação exige nova versão da extensão. |
