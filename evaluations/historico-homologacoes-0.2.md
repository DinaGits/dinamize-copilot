# Histórico de homologações e correções do plugin (versões 0.1.0 a 0.2.x)

Registro **histórico**, preservado da etapa anterior do projeto (11/12/2026). Os resultados abaixo se referem ao pacote do plugin e foram obtidos por **leitura e confronto com a base** por um agente sem histórico, e na auditoria da release 0.1.0. **Não são homologação operacional em conta real de cliente.** Itens sobre a antiga extensão de navegador foram omitidos (descontinuada; ver `docs/migration-report.md`). Menções a "extensão" e "canal" abaixo descrevem aquele contexto histórico.

## A. Auditoria da release v0.1.0 publicada
| Verificação | Resultado |
|---|---|
| 4 arquivos publicados (3 zips + SHA256SUMS) baixados da release | OK |
| `sha256sum -c` | 3/3 OK |
| `claude plugin validate` nos pacotes interno e cliente | OK |
| Diferença cliente × interno | Só `TRAINING_LOG.md` e `backlog/backlog.md` (substituídos por avisos) |
| Conteúdo autorizado no pacote do cliente | **Falhou na v0.1.0**: nome de cliente real, site, conta e lista de teste internas, nome do mantenedor e regras internas. Corrigido na v0.2.0 (ver `docs/issues-fixed.md`). |
| Rascunho duplicado | Existe um rascunho v0.1.0 a mais (gerado pelo disparo duplo do workflow). Aguarda autorização para excluir. |


## B. Plugin 0.2.0 — homologação independente (simulada, só leitura)
Um agente sem nenhum histórico do treinamento, lendo só o pacote do cliente, simulou um cliente novo.

| Item | Resultado |
|---|---|
| 9 skills com frontmatter válido; referências `${CLAUDE_PLUGIN_ROOT}` | 9/9 OK; 0 quebradas |
| 12 pedidos representativos (Copilot, segmentação quente, importação, e-mail Black Friday agendado, repique, boas-vindas, pop-up roleta, LP pré-cadastro, análise de envios, diagnóstico, estratégia de recompra, exportar base para terceiro) | 7 cobertos com passo a passo (nota 2), 4 parciais (nota 1: segmentação, importação, boas-vindas, pop-up), pedido de exportação a terceiro tratado com segurança |
| Consumo de contexto estimado | segmentação ~8,7 mil tokens; e-mail agendado ~14,5 mil; pop-up ~5,6 mil (~12 mil com o knowledge necessário). Maior custo fixo: protocolo de memória no Drive (~3 mil tokens) |
| Contradições encontradas | 13 (ver abaixo) |

**Correções aplicadas após a avaliação**, verificadas por busca no pacote do cliente regerado:
1. "Enviar agora" deixou de ser caminho e contorno padrão (marcado [SUBSTITUÍDO]).
2. A skill de contatos passa a exigir `knowledge/produto/segmentacao-e-dados.md` e avisa que a importação começa no clique de "Próximo passo" do passo 3. Nota 1 → 2.
3. Na skill de automações: "Salvar automação" ativa o fluxo, então é preciso pausar antes; foram indicados os playbooks de boas-vindas e recompra. Nota 1 → 2.
4. Na skill de pop-up: menu Canais > Pop-ups, Situação Inativo, gatilho obrigatório perguntado, leitura obrigatória do knowledge e só Claude in Chrome. O bloco Roleta continua PE.
5. Status do Builder de landing pages unificado como VP (sessão 8).
6. Nova regra: o agente nunca envia exportação com dados pessoais a terceiros.
7. Roteamento: diagnóstico → `dinamize-diagnostico`.
8. Versões alinhadas e regras do piloto delimitadas.
9. Pacote do cliente: memória no Drive opcional em todos os pontos, sem repositório privado nem time interno, e escalonamento para o Suporte Dinamize.

**Pendentes (registrados, não bloqueiam o piloto):**
- Reduzir o protocolo de memória no Drive carregado em toda tarefa (economia de ~3 mil tokens).
- Procedimento validado do bloco Roleta.
- Prefixo `TREINAMENTO_` citado como regra em alguns arquivos (para cliente, vale só em testes).
- Ponteiros para arquivos internos substituídos por avisos no pacote do cliente.
- Homologação operacional em conta real com o plugin instalado em conta Claude de cliente (piloto).

**Não executado:** nenhuma operação na Dinamize, nenhum disparo e nenhuma alteração em conta real ou de teste.


## C. Problemas do plugin encontrados e corrigidos (etapa 2)

| # | Problema | Onde | Correção |
|---|---|---|---|
| P1 | O pacote do cliente v0.1.0 levava o nome de um cliente real, o site dele, a conta e a lista de teste internas e o nome do mantenedor (isolamento entre clientes) | `knowledge/`, `scenarios/`, `knowledge/playbooks/`, skill de pop-up, `plugin.json` (autor) | Sanitização na geração do pacote (`scripts/clientpkg.py`, `distribution/sanitize-cliente.json`) + bloqueio no `validate.py`. Repositório e pacote interno intactos. |
| P2 | Regra interna "testar sempre no site scriptlari" iria para clientes | skill `dinamize-popup-incrivel`, `KNOWLEDGE_INDEX.md`, `knowledge/procedimentos/popups-cupom-fluxo-conversao.md` | No pacote do cliente: "use um site de teste do próprio cliente (nunca a loja em produção sem autorização)". |
| P3 | Protocolo de memória criaria pastas no Google Drive do cliente sem pedir | `references/00-memoria-operacional.md` | Overlay no pacote do cliente: memória opcional, só com conector e autorização; senão, resumo na conversa. |
| P4 | Persona interna ("copiloto do time de CS da Dinamize", "O usuário (Vinicius…)") | `dinamize-menu`, `dinamize-popup-incrivel` | Substituída no pacote do cliente. |
| P9 | Envio de tag pelo ambiente de trabalho bloqueado (403), impedindo gerar a release | GitHub Actions | `workflow_dispatch` no workflow Release (disparo pelo botão "Run workflow"). |
| P10 | O disparo duplo do workflow criou um rascunho de release v0.1.0 duplicado | Releases do repositório privado | Mantido até autorização para excluir (rascunho, não visível a clientes). |
| P11 | "Enviar agora" ensinado como caminho e contorno, contradizendo a regra de nunca usar | `knowledge/produto/envios-canais-relatorios.md`, `knowledge/troubleshooting/erros-e-limitacoes.md` | Marcado [SUBSTITUÍDO]; padrão é agendar com aprovação. |
| P12 | A importação começa ao clicar "Próximo passo" no passo 3, e a skill não avisava | `dinamize-contatos-segmentacao` | Leitura obrigatória do knowledge + aprovação antes do clique. |
| P13 | "Salvar automação" ativa o fluxo, sem aviso na skill | `dinamize-automacoes` | Pausar antes de salvar + playbooks. |
| P14 | Skill de pop-up com menu errado, Situação padrão Ativo e fallback para outro navegador | `dinamize-popup-incrivel` | Canais > Pop-ups, Inativo, gatilho perguntado, só Claude in Chrome. |
| P15 | Builder de landing pages dado como "não testado" e "validado" ao mesmo tempo | `knowledge/procedimentos/landing-pages.md`, índice, referências 09 e 13 | Status unificado (VP, sessão 8), anteriores marcados. |
| P16 | Sem regra explícita contra enviar exportações a terceiros | `references/02-seguranca.md` | Regra adicionada (LGPD). |
| P17 | Roteamento do diagnóstico ambíguo | `dinamize-menu`, `dinamize-relatorios-crm` | Opção 5 → `dinamize-diagnostico`. |
| P18 | Versões incoerentes (v1.0.0 na skill) e regras do piloto aplicadas a todos | `dinamize-copilot` | Título sem versão própria; regras do piloto delimitadas. |
| P19 | Pacote do cliente com Drive obrigatório, repositório privado e time interno | pacote do cliente | Substituições em `sanitize-cliente.json`. |
