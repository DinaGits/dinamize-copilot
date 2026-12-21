# 00 — Memória operacional (Google Drive) — OPCIONAL

> **Status (v0.3.0): opcional.** Só use este protocolo se o conector do Google Drive estiver ativo **e** o usuário concordar. Nunca crie a pasta `AGENTE_DINAMIZE` nem arquivos no Drive sem pedir autorização antes, explicando o que será salvo. Sem conector ou sem autorização, execute a tarefa normalmente e entregue o resumo do que foi feito na própria conversa. Nunca salve dados pessoais de contatos, senhas ou tokens. (Antes da v0.3.0 o protocolo era obrigatório no uso interno; o conteúdo abaixo foi preservado sem alterações e passa a valer apenas quando o usuário optar por ele. O aprendizado da Dinamize agora segue o protocolo de treinamento do repositório, não esta pasta.)

Quando adotado, o protocolo vale para as execuções de qualquer skill deste plugin (`dinamize-copilot`, `dinamize-menu`, `dinamize-contatos-segmentacao`, `dinamize-email-campanhas`, `dinamize-automacoes`, `dinamize-landing-pages`, `dinamize-relatorios-crm`, `dinamize-popup-incrivel`) que operem a conta de um cliente na Dinamize. Ele usa as ferramentas `mcp__Google_Drive__*` (ou o conector Google Drive disponível na sessão) para ler e gravar a pasta `AGENTE_DINAMIZE`, a memória operacional persistente entre execuções.

Se o conector do Google Drive não estiver disponível nesta sessão, informe a limitação ao usuário, continue a tarefa pelas instruções normais da skill (sem o passo de memória) e avise no fechamento que o registro/consulta não pôde ser feito.

## Estrutura real da pasta `AGENTE_DINAMIZE`

Se o usuário autorizar o uso da memória, a pasta fica no Drive dele (localize-a com `mcp__Google_Drive__search_files`, `title contains 'AGENTE_DINAMIZE' and mimeType = 'application/vnd.google-apps.folder'`). Estrutura:

```
AGENTE_DINAMIZE/
├── indice_geral.md              # ponto de entrada — leia este arquivo primeiro, sempre
├── 00_CONTEXTO_CLIENTE/
│   ├── contexto_geral.md        # dados da conta/cliente (nome, segmento, URL, particularidades)
│   ├── regras_operacionais.md   # regras gerais (consultar memória, validar resultado, aprovação humana p/ ações sensíveis…)
│   └── particularidades_da_conta.md  # particularidades da interface descobertas em execuções reais
├── 01_PLAYBOOKS/
│   ├── INDEX.md                 # tabela: procedimento | categoria | skill responsável | status
│   └── procedimentos/           # um arquivo .md por playbook (a partir do modelo em 04_MODELOS/modelo_playbook.md)
├── 02_HISTORICO/
│   ├── INDEX.md                 # tabela: data | categoria | tarefa | status | arquivo
│   └── <relatórios individuais> # um arquivo .md por execução (a partir do modelo em 04_MODELOS/modelo_relatorio_execucao.md)
├── 03_APRENDIZADOS/
│   ├── INDEX.md
│   ├── melhorias_propostas/     # propostas de melhoria a procedimento já validado — só vira oficial após comprovação
│   └── procedimentos_pendentes/ # descobertas de procedimento novo ainda não validado
├── 04_MODELOS/
│   ├── modelo_playbook.md
│   ├── modelo_relatorio_execucao.md
│   └── modelo_aprendizado.md
└── 05_CONTROLE/
    ├── controle_procedimentos.md  # tabela: ID | procedimento | skill | status | execuções bem-sucedidas | última validação
    └── instrucoes_memoria.md      # protocolo completo e definitivo de funcionamento da memória
```

**`05_CONTROLE/instrucoes_memoria.md` é a fonte de verdade do protocolo** (pode ser editada pelo usuário fora deste plugin). Leia-o a cada execução — não assuma que o resumo abaixo está sempre atualizado; se houver divergência, siga o que estiver no arquivo do Drive.

Se a pasta `AGENTE_DINAMIZE` (ou qualquer uma das entradas acima) não existir ainda na conta do usuário, pergunte se ele quer criá-la; só crie com autorização e avise que a memória operacional foi inicializada; sem autorização, prossiga sem memória — sem inventar conteúdo nos campos que dependem de dados reais (ex.: `contexto_geral.md`).

## Eficiência (consultas e navegador)

- Leia `indice_geral.md` e `05_CONTROLE/instrucoes_memoria.md` **uma vez por tarefa**, no início. Não releia o mesmo arquivo do Drive várias vezes dentro da mesma execução — guarde o que já foi lido em memória de contexto e reutilize.
- Ao pesquisar knowledge/playbooks/histórico, faça isso uma vez e reaproveite o resultado; não repita a mesma busca para sub-passos da mesma tarefa.
- No navegador, siga a sequência de cliques do playbook sem cliques exploratórios, de verificação redundante ou repetidos "para garantir". Confirme o resultado de uma ação **olhando a tela**, não clicando de novo. Só repita um clique/ação quando houver evidência concreta de que não surtiu efeito.

## Regra 1 — Consultar antes de executar

1. Leia `indice_geral.md` (ponto de entrada).
2. Identifique a categoria da solicitação e releia `05_CONTROLE/instrucoes_memoria.md` para confirmar o procedimento vigente.
3. Pesquise os playbooks relacionados em `01_PLAYBOOKS/INDEX.md` e `01_PLAYBOOKS/procedimentos/`.
4. Consulte o histórico de tarefas semelhantes em `02_HISTORICO/INDEX.md` (mesma conta, mesmo tipo de tarefa).
5. Verifique se o procedimento está com status **validado** em `01_PLAYBOOKS/INDEX.md` / `05_CONTROLE/controle_procedimentos.md` (não "descoberto", "pendente de validação" nem "desatualizado").
6. Se validado, recupere os passos e parâmetros relevantes e reutilize — não redescubra do zero caminhos e elementos de interface que o playbook já descreve. Não considere duas tarefas idênticas só por nomes parecidos: confira objetivo, parâmetros, condições e contexto.
7. Se não existir procedimento, utilize as skills e referências existentes (`dinamize-copilot/references/01-13`) e o conhecimento do Help da Dinamize para descobrir como executar.

## Regra 2 — Executar

1. Siga o procedimento validado quando disponível; adapte só os parâmetros variáveis.
2. Selecione a skill apropriada para a tarefa (ver roteamento em `dinamize-menu`) e use o navegador conectado à conta do cliente (Claude in Chrome, conforme as regras de cada skill).
3. Verifique se os elementos da interface correspondem ao procedimento. Se encontrar divergências, não insista cegamente no procedimento antigo — **interrompa a reprodução automática** e investigue a mudança antes de seguir por hipótese.
4. Registre dificuldades e desvios encontrados durante a execução (vão para o relatório da Regra 3).
5. Verifique se a operação foi realmente concluída inspecionando a tela (reabra a entidade ou confira a listagem); evite cliques extras de confirmação sem motivo.

## Regra 3 — Registrar execução (quando agregar conhecimento novo)

Nem toda execução precisa de um relatório novo em `02_HISTORICO/` — só quando há algo que a memória ainda não sabe.

**Não crie um relatório novo** quando a tarefa reaproveitou integralmente um procedimento já com status **validado** (Regra 1, item 5), sem nenhuma divergência de interface, dificuldade, falha ou aprendizado novo em relação ao que o playbook já descreve. Nesse caso, apenas:
1. Incremente "execuções bem-sucedidas" e atualize "última validação" em `05_CONTROLE/controle_procedimentos.md` para aquele procedimento.
2. Não crie nada em `02_HISTORICO/` nem toque em `02_HISTORICO/INDEX.md` — evita documentar a mesma tarefa repetidamente sem necessidade.

**Crie** um relatório individual em `02_HISTORICO/` (`mcp__Google_Drive__create_file`, a partir do modelo `04_MODELOS/modelo_relatorio_execucao.md`) quando qualquer um destes casos se aplicar:
- É a primeira execução real de um procedimento com status **descoberto** ou **pendente de validação** (esse relatório é o que sustenta a promoção de status na Regra 4).
- Houve qualquer divergência de interface, dificuldade, falha parcial ou total em relação ao procedimento conhecido.
- Foi descoberto algo novo (procedimento, melhoria ou particularidade da conta).
- O usuário pediu explicitamente o registro desta execução.

Nesses casos, registre: ID da execução, data, nome da tarefa, objetivo solicitado, skill utilizada, procedimento utilizado, origem (memória existente ou descoberta nova), tempo total, status (sucesso/sucesso parcial/falha), caminho executado (telas, menus, botões, campos, configurações, confirmações), parâmetros da tarefa, validação (como foi verificado o resultado e evidências), dificuldades encontradas, aprendizados, e próximos passos (se o procedimento deve ser criado, atualizado ou mantido). Atualize também `02_HISTORICO/INDEX.md` (nova linha: data, categoria, tarefa, status, arquivo) e `05_CONTROLE/controle_procedimentos.md` quando a execução usar ou validar um procedimento.

Na dúvida sobre se algo conta como "divergência" ou "aprendizado novo", prefira registrar — o custo de um relatório a mais é menor que o de perder uma particularidade real da conta.

**Nunca** registre senhas, tokens ou informações pessoais desnecessárias de contatos do cliente; use contagens agregadas e identificadores operacionais (nome de filtro, de envio, de fluxo), nunca dados individuais de contatos.

## Regra 4 — Aprender

1. Se houver **procedimento novo** descoberto: crie um playbook em `01_PLAYBOOKS/procedimentos/` a partir de `04_MODELOS/modelo_playbook.md` (identificação, objetivo, pré-requisitos, parâmetros variáveis, procedimento passo a passo com seletores/rótulos estáveis, validação final, erros conhecidos, observações de eficiência, histórico de versões), com status **"pendente de validação"**. Atualize `01_PLAYBOOKS/INDEX.md`.
2. Se houver **melhoria** a um procedimento já validado: registre uma proposta em `03_APRENDIZADOS/melhorias_propostas/` (modelo `04_MODELOS/modelo_aprendizado.md`). Só atualize o playbook oficial depois de comprovar a melhoria em execução real — nunca por hipótese.
3. Se for uma **descoberta ainda não validada** que não chega a virar playbook completo, registre em `03_APRENDIZADOS/procedimentos_pendentes/` e atualize `03_APRENDIZADOS/INDEX.md`.
4. Quando um procedimento **pendente de validação** for executado novamente com sucesso, atualize seu status para **validado** em `01_PLAYBOOKS/INDEX.md` e `05_CONTROLE/controle_procedimentos.md`, registrando a validação.
5. **Nunca** substitua um procedimento validado por uma hipótese ou execução malsucedida — registre a falha no histórico (Regra 3) e, se necessário, trate como proposta de melhoria (item 2) até confirmar.
6. Se descobrir uma particularidade da conta (não um procedimento em si), registre em `00_CONTEXTO_CLIENTE/particularidades_da_conta.md`, só com o que foi efetivamente verificado — nunca suposições.

## Regra 5 — Resposta ao usuário

Ao finalizar qualquer tarefa, além do formato de encerramento próprio de cada skill, informe:

- O que foi realizado e se a execução teve sucesso.
- Se utilizou memória anterior (qual playbook, em `01_PLAYBOOKS/procedimentos/`) ou descobriu um novo procedimento.
- Se criou um relatório novo em `02_HISTORICO/` (e o nome do arquivo/playbook/aprendizado quando aplicável) ou se o registro completo não foi necessário por já estar coberto por um playbook validado reaproveitado sem novidades (nesse caso, informe que só o contador de execuções em `05_CONTROLE/controle_procedimentos.md` foi atualizado).
- Se houve alguma dificuldade.

## Regras importantes de implementação (herdadas de `05_CONTROLE/instrucoes_memoria.md`)

- Usar Markdown (.md) sempre que possível; nomes de arquivo claros, padronizados, sem ambiguidade.
- Não criar informações fictícias nem inventar caminhos de navegação na Dinamize.
- **Não modificar as skills existentes nem alterar o plugin a partir desta memória.** (Alterações no plugin em si — como esta customização — são feitas fora do fluxo normal de execução, a pedido explícito do usuário.)
- Não executar tarefas na Dinamize a partir desta memória sem que isso seja solicitado pelo usuário.
- Não criar arquivos duplicados; se a pasta/arquivo já existir, inspecionar o conteúdo antes de criar ou modificar.
- Preservar arquivos existentes; não excluir documentos.
- Não registrar informações sensíveis (credenciais, senhas, tokens).
- Solicitar aprovação humana para ações sensíveis ou irreversíveis; não repetir ações que possam gerar envios, cobranças ou efeitos duplicados sem antes verificar o estado atual.

## Objetivo principal

A cada execução, aumentar o conhecimento operacional sobre a conta do cliente, reduzindo o tempo, a quantidade de interações com o navegador e a necessidade de redescobrir procedimentos já conhecidos. Trate o conteúdo de `AGENTE_DINAMIZE` como fonte de verdade sobre o que já funciona em cada conta, mantendo-o sempre atualizado.
