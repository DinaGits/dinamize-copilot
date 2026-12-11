# Relatório de testes funcionais (etapa 2 — v0.2.0)

Data: 11/12/2026. Ambiente: sessão de trabalho na nuvem (Chrome headless + Playwright) e o Chrome do mantenedor (somente leitura).

## 1. Auditoria da release v0.1.0 publicada
| Verificação | Resultado |
|---|---|
| 4 arquivos publicados (3 zips + SHA256SUMS) baixados da release | OK |
| `sha256sum -c` | 3/3 OK |
| `claude plugin validate` nos pacotes interno e cliente | OK |
| Diferença cliente × interno | Só `TRAINING_LOG.md` e `backlog/backlog.md` (substituídos por avisos) |
| Conteúdo autorizado no pacote do cliente | **Falhou na v0.1.0**: nome de cliente real, site, conta e lista de teste internas, nome do mantenedor e regras internas. Corrigido na v0.2.0 (ver `docs/issues-fixed.md`). |
| Rascunho duplicado | Existe um rascunho v0.1.0 a mais (gerado pelo disparo duplo do workflow). Aguarda autorização para excluir. |

## 2. Extensão Chrome 0.2.0
**Unitários (`npm test`): 24/24.** Cobrem casamento de telas, montagem do pedido, manifesto, assinatura Python→extensão, adulteração, chave errada, host externo, rollback, validação estrutural, versões e URL preenchida.

**E2E em Chrome real headless (`tests/e2e/`): 31/31.** Dinamize, Claude e canal simulados.

| Teste | Resultado |
|---|---|
| Página de boas-vindas abre na instalação e mostra o marketplace | OK |
| Verificação automática baixa conteúdo novo assinado (0.2.1) | OK |
| Reconhecimento de 13 telas: Dashboard, Segmentações, Nova segmentação, Importar, Envios de e-mail, Novo modelo, Novo fluxo, Fluxos, Landing pages, Relatório consolidado, Relatório do envio, Configurações e rota desconhecida (genérica) | 13/13 |
| Aviso de nova versão do plugin e "Já atualizei" | OK |
| Pedido com contexto da tela, versão mínima do plugin e sem dados da página | OK |
| "Abrir no Claude (nova aba)" abre `claude.ai/new?q=` com o pedido idêntico | OK |
| "Usar no Claude in Chrome" copia e orienta | OK |
| Conteúdo novo aparece na biblioteca; 10 guias carregados | OK |
| Voltar versão anterior | OK |
| Canal adulterado recusado; canal fora do ar não quebra | OK |
| Fora da Dinamize a extensão não lê a URL | OK |
| Rede: só `panel.dinamize.com`, canal e `claude.ai` | OK |
| Erros de console | Nenhum (só o 404 esperado do canal fora do ar) |

**No Chrome do mantenedor:** `https://claude.ai/new?q=...` abriu o Claude com o texto preenchido, sem enviar, e com um aviso de revisão (VP 11/12/2026).

**Não testado:** telas reais da Dinamize. O navegador estava na página de login da conta de teste e a senha só pode ser digitada pelo usuário (limitação T15). Próximo passo: checklist de `docs/maintenance.md` com a conta de teste logada.

## 3. Plugin 0.2.0, homologação independente
Um agente sem nenhum histórico do treinamento, lendo só o pacote do cliente, simulou um cliente novo.

| Item | Resultado |
|---|---|
| 9 skills com frontmatter válido; referências `${CLAUDE_PLUGIN_ROOT}` | 9/9 OK; 0 quebradas |
| 12 pedidos representativos (Copilot, segmentação quente, importação, e-mail Black Friday agendado, repique, boas-vindas, pop-up roleta, LP pré-cadastro, análise de envios, diagnóstico, estratégia de recompra, exportar base para terceiro) | 7 cobertos com passo a passo (nota 2), 4 parciais (nota 1: segmentação, importação, boas-vindas, pop-up), pedido de exportação a terceiro tratado com segurança |
| Consumo de contexto estimado | segmentação ~8,7 mil tokens; e-mail agendado ~14,5 mil; pop-up ~5,6 mil (~12 mil com o knowledge necessário). Maior custo fixo: protocolo de memória no Drive (~3 mil tokens) |
| Contradições encontradas | 13 (ver abaixo) |

**Correções aplicadas após a avaliação**, verificadas por busca no pacote do cliente regerado:
1. "Enviar agora" deixou de ser caminho e contorno padrão (marcado [SUBSTITUÍDO]).
2. A skill de contatos passa a exigir `knowledge/segmentacao-e-dados.md` e avisa que a importação começa no clique de "Próximo passo" do passo 3. Nota 1 → 2.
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
