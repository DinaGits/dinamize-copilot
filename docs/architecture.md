# Arquitetura e decisões

O projeto é **somente** a estrutura oficial de conhecimento, skills, procedimentos, estratégias, regras e distribuição do plugin **Dinamize Copilot** para o Claude. Não há extensão própria, aplicativo, interface intermediária, gerador de prompts nem servidor.

## Estrutura
```
.claude-plugin/marketplace.json        marketplace INTERNO (dinamize-interno): os dois plugins abaixo
plugins/dinamize-copilot/              plugin oficial (fonte do pacote do cliente)
  .claude-plugin/plugin.json           nome, versão (única fonte de versão), licença
  skills/                              dinamize-copilot (orquestrador) + 8 skills de domínio + menu opcional
  knowledge/{produto,procedimentos,playbooks,estrategias,troubleshooting,exemplos,glossario}
  KNOWLEDGE_INDEX.md  CAPABILITIES.md  REGRAS.md  README.md  CHANGELOG.md
plugins/dinamize-copilot-treinamento/  plugin INTERNO de aprendizado contínuo (nunca vai ao cliente)
training/                              registros (records/), modelo, log, backlog
security/                              política de execução, confirmações, privacidade, permissões
distribution/sanitize-cliente.json     regras de sanitização do pacote público
evaluations/                           cenários, regressão, histórico e registro de homologação real
scripts/                               validate.py, clientpkg.py, build_dist.py
tests/                                 testes estruturais (stdlib)
docs/                                  esta documentação
.github/                               CI, pacote candidato, release manual
```
Pastas vazias não existem. `knowledge/integracoes/` só será criada quando houver conteúdo validado (hoje há lacuna registrada em `estrategias/mapa-de-cobertura-crm.md`).

## Decisões
| # | Decisão | Motivo | Alternativas descartadas |
|---|---|---|---|
| D1 | Conhecimento canônico **dentro do plugin** (`plugins/dinamize-copilot/knowledge/`) | O plugin é autocontido: instalado, carrega seus próprios arquivos por `${CLAUDE_PLUGIN_ROOT}` | `knowledge/` na raiz do repositório: o plugin instalado não enxerga arquivos fora da própria pasta |
| D2 | Fonte única, pacote do cliente **gerado** por sanitização | Evita duas bases divergentes | Repositório separado editado à mão |
| D3 | Dois plugins no marketplace interno; o de treinamento nunca sai | Separar treino de operação do cliente | Misturar o protocolo de treinamento no plugin do cliente |
| D4 | Orquestrador `dinamize-copilot` com carregamento progressivo; menu opcional | Metadados ~100 tokens sempre; corpo e referências só sob demanda | Menu obrigatório; ler a base inteira |
| D5 | Memória no Google Drive opcional | O cliente não pode depender de Drive nem de histórico | Protocolo obrigatório de memória |
| D6 | Registros de treinamento em `training/records/` com campo `status` | Uma pasta por status obriga mover arquivos e quebra links | `inbox/`, `discoveries/` etc. |
| D7 | Operação só pelo Claude in Chrome oficial, pela interface visível | Respeita permissões do usuário e a política de execução | Extensão própria, API, MCP próprio |
| D8 | Versão só em `plugin.json` | Documentação oficial: declarar em dois lugares gera conflito; atualização só chega quando a versão muda | Versão no marketplace |
| D9 | Publicação no repositório público é **manual e aprovada** | Nenhuma alteração não aprovada chega ao cliente | Publicação automática por merge |

## Limite inerente de segurança
As instruções do plugin orientam o Claude, mas **não são uma barreira técnica absoluta**: um modelo pode errar ou ser induzido por conteúdo de página. Por isso a política exige aprovação explícita para ações críticas, o Claude in Chrome tem seus próprios controles de permissão, e o plugin trata texto de páginas como dado. Ver `security/execution-policy.md`.
