# Permissões

## Do agente (Claude)
O agente opera com as permissões do **usuário logado** na Dinamize. Ele não amplia permissões, não cria usuários e não altera perfis de acesso. Se faltar permissão, explica o bloqueio e indica quem pode resolver (admin da conta ou CS Dinamize).

## Da extensão Dinamize Copilot (Manifest V3)
| Permissão | Por quê |
|---|---|
| `sidePanel` | Painel lateral nativo |
| `storage` | Preferências e cache do conteúdo |
| `clipboardWrite` | Copiar o prompt preparado quando o usuário clica |
| `host_permissions`: `https://panel.dinamize.com/*`, `https://studio.dinamize.com.br/*` | Identificar a tela atual e destacar elementos apenas nesses domínios |

Não solicitadas: `tabs` (todas as abas), `<all_urls>`, `cookies`, `webRequest`, `history`, `scripting` com código remoto. Qualquer permissão nova exige revisão de segurança no PR.

## Do repositório
- Repositório privado. Mantenedor: Vinicius Alves (CS/Onboarding). Proteção de branch `main` recomendada: PR obrigatório e CI verde.
- Clientes não recebem acesso ao repositório; recebem pacotes de release (zip do plugin e da extensão).
- O app GitHub do Claude só deve ter acesso aos repositórios necessários.
