# Problemas encontrados e corrigidos (etapa 2 — 11/12/2026)

| # | Problema | Onde | Correção |
|---|---|---|---|
| P1 | O pacote do cliente v0.1.0 levava o nome de um cliente real, o site dele, a conta e a lista de teste internas e o nome do mantenedor (isolamento entre clientes) | `knowledge/`, `scenarios/`, `playbooks/`, skill de pop-up, `plugin.json` (autor) | Sanitização na geração do pacote (`scripts/clientpkg.py`, `distribution/sanitize-cliente.json`) + bloqueio no `validate.py`. Repositório e pacote interno intactos. |
| P2 | Regra interna "testar sempre no site scriptlari" iria para clientes | skill `dinamize-popup-incrivel`, `KNOWLEDGE_INDEX.md`, `knowledge/popups-cupom-fluxo-conversao.md` | No pacote do cliente: "use um site de teste do próprio cliente (nunca a loja em produção sem autorização)". |
| P3 | Protocolo de memória criaria pastas no Google Drive do cliente sem pedir | `references/00-memoria-operacional.md` | Overlay no pacote do cliente: memória opcional, só com conector e autorização; senão, resumo na conversa. |
| P4 | Persona interna ("copiloto do time de CS da Dinamize", "O usuário (Vinicius…)") | `dinamize-nexos-jr`, `dinamize-popup-incrivel` | Substituída no pacote do cliente. |
| P5 | Atualização remota desativada e só com SHA-256 (sem autenticidade) | `chrome-extension/services/content-store.js` | Canal assinado (ECDSA P-256), verificação de host e estrutura, rollback, verificação automática. |
| P6 | Fluxo "copiar → abrir Claude → colar" com passo manual evitável | painel da extensão | "Abrir no Claude (nova aba)" com o pedido preenchido; "Usar no Claude in Chrome" copia e orienta. |
| P7 | Nenhum aviso quando o plugin do cliente fica desatualizado | extensão e plugin | Aviso de nova versão no painel + "Versão mínima do plugin" em cada pedido, checada pela skill de entrada. |
| P8 | Cliente sem orientação após instalar a extensão | extensão | Página de boas-vindas aberta na instalação. |
| P9 | Envio de tag pelo ambiente de trabalho bloqueado (403), impedindo gerar a release | GitHub Actions | `workflow_dispatch` no workflow Release (disparo pelo botão "Run workflow"). |
| P10 | O disparo duplo do workflow criou um rascunho de release v0.1.0 duplicado | Releases do repositório privado | Mantido até autorização para excluir (rascunho, não visível a clientes). |

| P11 | "Enviar agora" ensinado como caminho e contorno, contradizendo a regra de nunca usar | `knowledge/envios-canais-relatorios.md`, `knowledge/erros-e-limitacoes.md` | Marcado [SUBSTITUÍDO]; padrão é agendar com aprovação. |
| P12 | A importação começa ao clicar "Próximo passo" no passo 3, e a skill não avisava | `dinamize-contatos-segmentacao` | Leitura obrigatória do knowledge + aprovação antes do clique. |
| P13 | "Salvar automação" ativa o fluxo, sem aviso na skill | `dinamize-automacoes-captacao` | Pausar antes de salvar + playbooks. |
| P14 | Skill de pop-up com menu errado, Situação padrão Ativo e fallback para outro navegador | `dinamize-popup-incrivel` | Canais > Pop-ups, Inativo, gatilho perguntado, só Claude in Chrome. |
| P15 | Builder de landing pages dado como "não testado" e "validado" ao mesmo tempo | `knowledge/landing-pages.md`, índice, referências 09 e 13 | Status unificado (VP, sessão 8), anteriores marcados. |
| P16 | Sem regra explícita contra enviar exportações a terceiros | `references/02-seguranca.md` | Regra adicionada (LGPD). |
| P17 | Roteamento do diagnóstico ambíguo | `dinamize-nexos-jr`, `dinamize-relatorios-crm` | Opção 5 → `dinamize-diagnostico`. |
| P18 | Versões incoerentes (v1.0.0 na skill) e regras do piloto aplicadas a todos | `dinamize-copilot` | Título sem versão própria; regras do piloto delimitadas. |
| P19 | Pacote do cliente com Drive obrigatório, repositório privado e time interno | pacote do cliente | Substituições em `sanitize-cliente.json`. |

Detalhes da homologação: `docs/test-report.md`.
