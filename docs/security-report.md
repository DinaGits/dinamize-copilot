# Relatório de segurança (etapa 2 — v0.2.0)

Data: 11/12/2026. Escopo: extensão Chrome 0.2.0, plugin 0.2.0 (pacote do cliente), canal de distribuição.

| # | Verificação | Como foi testado | Resultado |
|---|---|---|---|
| S1 | Isolamento entre clientes | Busca de nomes de clientes, contas, listas e pessoas internas no pacote do cliente após a sanitização (`clientpkg.forbidden_hits`, no `validate.py`, no `build_dist.py` e no `build_channel.py`) | **Corrigido.** A v0.1.0 levava nome de cliente real, conta e lista internas e regras pessoais. Na v0.2.0: 0 ocorrências. A extensão não guarda nada por cliente além de preferências locais no navegador. |
| S2 | Proteção do repositório privado | Repositório continua `Private`; canal público gerado só a partir do pacote sanitizado; nenhum token na extensão | OK. O canal público expõe só o conhecimento do pacote do cliente (o mesmo do zip entregue a clientes). |
| S3 | Ausência de credenciais | Varredura de padrões (`ghp_`, `github_pat_`, `sk-ant-`, `AKIA`, chaves privadas, e-mails) em todos os zips e no canal | OK: 0 ocorrências. A chave privada de assinatura fica fora do repositório. |
| S4 | Permissões da extensão | `manifest.json` + `validate.py` | Mínimas: `sidePanel`, `storage`, `clipboardWrite`; hosts só `panel.dinamize.com` e `studio.dinamize.com.br`. Sem `tabs`, `cookies`, `webRequest`, `history`, `scripting`, `<all_urls>`. |
| S5 | Dados pessoais | Teste E2E com e-mail fictício na página; revisão do content script | OK. O content script só envia URL e título; o destaque lê texto de botões sob pedido. O pedido montado não contém dados da página (teste "prompt sem e-mail da página"). Rotas com IDs numéricos são anonimizadas (`<id>`). |
| S6 | Atualizações remotas | Testes unitários + E2E com canal real assinado, canal adulterado, chave errada, arquivo de outro host e canal fora do ar | OK. Assinatura ECDSA P-256 obrigatória, SHA-256 por arquivo, mesmo host, validação de estrutura, só JSON (sem código remoto, CSP `script-src 'self'`), rollback. |
| S7 | Prompt injection | Revisão de regras do plugin e da extensão | OK. O plugin trata páginas, e-mails e HTML como dados (`references/02-seguranca.md`; `dinamize-nexos-jr`). A extensão renderiza tudo com `textContent`. O conteúdo remoto só entra assinado. O Claude mostra aviso de revisão ao receber texto preenchido pelo link, e nada é enviado sem o clique do usuário. |
| S8 | Confirmação de operações críticas | `validate.py` (nível 4 exige confirmação "Sim"), extensão (aviso nível 4 + regra "aprovo" no pedido), plugin (`02-seguranca.md`) | OK. Envio, agendamento, ativação, publicação, importação, exportação e exclusão exigem aprovação explícita. |
| S9 | Domínios | Registro de todas as requisições no teste E2E | OK. Só `panel.dinamize.com`, `dinagits.github.io` (canal) e `claude.ai` (quando o usuário clica). |
| S10 | Telemetria | Revisão de código (`fetch` só do canal com `credentials: 'omit'`) e rede no E2E | OK. Nenhuma telemetria. A verificação de atualização não envia identificadores. Pode ser desligada em Configurar. |

## Riscos residuais
- **Conhecimento público:** o pacote do cliente fica acessível a qualquer pessoa no canal. Mitigação futura: serviço com autenticação (ver `docs/costs.md`).
- **Chave de assinatura:** quem tiver a chave privada pode publicar conteúdo aceito pela extensão. Guardar em gerenciador de senhas e no segredo `DZ_CHANNEL_SIGNING_KEY`; em caso de vazamento, gerar nova chave e publicar nova versão da extensão com a nova chave pública.
- **Instalação em modo desenvolvedor:** enquanto a extensão não estiver na Chrome Web Store, o Chrome mostra o aviso de extensões em modo desenvolvedor e não atualiza o código automaticamente.
- **Operação pelo Claude in Chrome:** as ações na Dinamize são executadas pelo Claude do cliente; a segurança depende das regras do plugin e das confirmações do próprio Claude in Chrome.

## Revisão da preparação comercial

- Os pedidos gerados passaram a usar somente nomes de produto, módulo e tela do catálogo como contexto da aba. Um teste inclui identificador numérico, segmento textual e parâmetro fictício na rota e verifica que nenhum deles entra no pedido.
- Ao escolher «Abrir no Claude», o navegador recebe uma URL com o texto editado no parâmetro `q`. A aprovação para enviar a mensagem ocorre no Claude, depois dessa transferência. O painel informa o caminho do texto antes de o usuário escolher a ação.
- O E2E usa uma chave descartável em uma cópia temporária da extensão e testa aceitação da assinatura, adulteração e rollback sem acessar o canal real.
