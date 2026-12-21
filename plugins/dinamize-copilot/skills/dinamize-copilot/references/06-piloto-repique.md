# 06 — Piloto de ponta a ponta: quentes → e-mail → repique

## 0. Regras definidas pelo responsável do piloto interno
> Movidas da `SKILL.md` do orquestrador em 21/12/2026 (conteúdo preservado). Valem só para o piloto interno de repique. Para os demais usuários, público, modelo, data e hora vêm do pedido do usuário e são confirmados antes de agendar. [11/12/2026]
- Contato quente = classificação nativa **Temperatura → Quentes** na segmentação. Não recalcular com janelas de abertura ou clique.
- Criar/salvar um filtro denominado `Contatos Quentes` (nome operacional proposto; reutilizar somente se equivalente).
- Usar o modelo salvo `Modelo Padrão` (se a conta usar caixa diferente, identificar pelo nome equivalente inequívoco). Não alterar o original.
- Envio pontual para o filtro salvo, amanhã às 07:00 no fuso verificado da conta. Recorrência desativada.
- Repique em fluxo para destinatários daquele envio que não tenham abertura registrada, após dois dias; impedir reentrada e duplicidades. Referenciar o envio exato, não uma campanha genérica ou a temperatura atual.
- A política de conteúdo/assunto do repique ainda não foi definida. Sugerir a mesma peça com novo assunto coerente, mas não enviar nem ativar sem aprovação do conteúdo e da configuração.
- O mecanismo nativo para referenciar um envio futuro e testar não abertura ainda não foi confirmado. Se não for possível provar o vínculo e o momento de avaliação na interface, não ativar o fluxo. Não substituir a automação por um segundo envio pontual sem autorização.

## 1. Contrato da tarefa
Requisitos confirmados pelo responsável: criar e salvar segmentação nativa Temperatura=Quentes; criar envio a partir do modelo padrão salvo; selecionar o filtro salvo; agendar para amanhã às 07:00; criar fluxo de repique dois dias depois para quem não abriu aquele envio. O navegador é o único mecanismo de execução. As ações de agendamento e ativação exigem aprovação. `Contatos Quentes`, `Modelo Padrão` e os títulos abaixo são convenções operacionais; confirme a identidade real no sistema.

Decisões propostas, ainda não aprovadas como padrão definitivo: manter a peça original no repique e sugerir outro assunto fiel ao conteúdo; usar D+2 a partir do horário de disparo programado como interpretação inicial de “dois dias depois”, com preferência por confirmar o comportamento real de entrega/espera. Se for relevante que cada contato aguarde 48 horas após sua entrega efetiva, isso difere de uma execução em data fixa e deve ser explicitado. Não simule equivalência. Em qualquer alternativa, evitar enviar antes de a janela de dois dias aplicável terminar.

## 2. Pré-voo
- Leia 01–05, 07 e política 02. Confirme que a skill foi carregada e navegador está disponível.
- Confirme conta, ambiente, lista, data civil atual e fuso; não peça informações já visíveis. Registre data de amanhã e horário alvo absoluto; calcule D+2 em relação ao envio original, não à criação do fluxo.
- Localize Modelo Padrão em consulta e confirme que é utilizável. Procure filtro e envios/fluxos homônimos. Não criar duplicata.
- Investigue se Fluxos oferece evento/condição por envio específico, espera e controle de reentrada, antes de qualquer agendamento. Se o editor exigir um envio para mostrar opções, prepare um rascunho primeiro. Não grave fluxo que seja automaticamente ativado.
- Confirme que o tracking de aberturas é apropriado e que não há configuração de domínio inválida. Identifique se o modelo possui assunto e remetente ou se esses elementos precisam ser definidos.

## 3. Checkpoint A — filtro salvo
Acesse Segmentações na lista correta. Procure filtro existente. Reutilize apenas se equivalente. Se não existir, crie filtro com nome Contatos Quentes. Escolha categoria Temperatura e valor Quentes. Confira que não está selecionada outra temperatura. Não acrescente filtros de cliques, aberturas recentes, compras ou marcadores. Salve e reabra. Registre título, lista, regra e total observado. Se não for possível salvar a classificação como filtro, pare: a tarefa exige filtro reutilizável. Se zero, reporte e preserve filtro sem agendar.

## 4. Checkpoint B — envio preparado
Na área Canais → E-mail, abra Novo envio (confira equivalentes na versão atual). Tipo pontual. Público: Segmentar por filtro → entidade do checkpoint A. Não selecione público geral. Título sugerido: `CQ | AAAA-MM-DD | 07h | Original`. Na edição da mensagem, escolha A partir de um modelo → Modelo Padrão. Preserve modelo. Confira assunto e remetente; se não houver assunto, proponha texto consistente com a peça e inclua no pedido de aprovação. Não invente remetente; se faltar, procure opção válida e inequívoca ou solicite escolha.

Passe pelas validações. Corrija apenas na cópia e dentro da autorização. Preserve descadastro e tracking; nenhuma publicação social. Consulte prévia e total apto. Configure agendamento sem confirmar, ou salve com Não enviar agora para obter referência persistida. Reabra o rascunho e registre identidade. Se o assistente não permitir salvar antes do agendamento, investigue fluxo por consulta e identifique o bloqueio potencial.

## 5. Checkpoint C — fluxo preparado, sem ativar
Abra Fluxos. Procure automação já criada para este envio. Inicie novo fluxo inativo, se possível. Nome sugerido: `Repique | CQ | AAAA-MM-DD | D+2`. Siga 05 e confirme se o envio original pode ser selecionado. Não use título como prova única quando houver duplicidade. Configure evento de origem e intervalo compatível com o requisito; assegure que a condição de não abertura é avaliada após a espera e antes do repique. Restrinja a quem recebeu o original e continua apto. Configure uma única mensagem de repique com conteúdo autorizado. Verifique impedimento de reentrada para o mesmo envio e contato. Examine todas as saídas. Salve inativo se permitido; reabra e verifique.

Se o vínculo só estiver disponível após agendar, mas antes do disparo, explique isso e obtenha aprovação separada para o agendamento com a dependência explicitada; após confirmá-lo, finalize o fluxo inativo e valide novamente. Se só estiver disponível após disparo, solicite decisão humana: agendar o original aceitando que o fluxo não estará pronto agora, ou manter rascunho. Nunca esconder essa limitação. Não trocar o objetivo por envio manual em D+2.

## 6. Checkpoint D — aprovação
Apresente em um resumo: conta/lista/ambiente; filtro e regra; total filtrado e apto observado; envio, assunto, modelo, remetente; horário e fuso; ausência de recorrência; validações e avisos; fluxo de repique com referência ao original, condição, intervalo, mecanismo de não repetição, conteúdo e estado; eventual dependência ainda não resolvida. Solicite aprovações separáveis: (1) agendar original; (2) ativar fluxo. Se o repique não estiver configurado, peça apenas aprovação do original caso o usuário aceite esse resultado parcial. Não ativar com conteúdo indefinido ou vínculo não comprovado.

## 7. Checkpoint E — efetivar e verificar
Reabra envio, confira ausência de alterações desde a aprovação, selecione Agendar envio e confirme data/hora. Verifique listagem e detalhes. Não repetir clique em caso de incerteza. Reabra fluxo e confirme que o vínculo ainda aponta para o envio original (não outra versão ou duplicata), que o agendamento continua correto e que a condição está vigente. Se a ativação só puder acontecer antes do evento inicial, verifique que o horário ainda é futuro e que não há intervalo em que o evento possa ser perdido. Com autorização específica, ative o fluxo. Confirme status e configuração persistida. Não declare que o repique ocorreu, apenas que ficou configurado/ativo para a execução futura.

## 8. Cenário fictício de calendário
Se hoje for 02/12/2026 no fuso verificado, amanhã é 03/12/2026 às 07:00. Dois dias depois da hora prevista são 05/12/2026 às 07:00 no mesmo fuso, se a regra for de horário fixo e não houver alteração de offset. Esses valores são exemplo, nunca datas fixas da skill. O horário real de entrega pode ser posterior ao horário agendado. Se o sistema usar espera por contato após evento real, o repique poderá ocorrer em momentos diferentes. Descreva o comportamento verdadeiro antes de aprovar.

## 9. Casos críticos
| Situação | Resposta do agente |
|---|---|
| Modelo inexistente | Não escolher outro silenciosamente; informar e pedir definição |
| Mesmo filtro já existe e é equivalente | Reutilizar, sem duplicar |
| Filtro homônimo incompatível | Não alterar existente; criar variante identificável se autorizado |
| Envio já agendado com mesmas condições | Não agendar novamente; conferir se pertence a esta execução |
| Contatos aptos = 0 | Não agendar; informar |
| Fuso não comprovado | Confirmar com usuário antes de agendar |
| Domínio inválido ou conteúdo quebrado | Bloquear confirmação; apontar o motivo |
| Gatilho só aceita envio concluído | Registrar dependência e oferecer decisão parcial |
| Não há verificação de abertura após espera | Não ativar |
| Não há garantia de execução única | Não ativar |
| Recorrência padrão ligada | Desligar no envio, conferir persistência |
| Usuário nega aprovação | Manter rascunhos seguros, sem agendar/ativar |
| Erro após clique final | Conferir listagem antes de tentar novamente |

## 10. Comando do piloto
> Na conta de homologação aberta no Chrome (via Claude in Chrome), use a skill dinamize-copilot. Crie e salve uma segmentação de Temperatura = Quentes. Crie um envio pontual a partir do modelo salvo Modelo Padrão, direcionado exclusivamente ao filtro salvo. Prepare o agendamento para amanhã às 07:00 no fuso da conta. Crie também um fluxo de repique para os contatos que receberam esse envio e não tenham abertura registrada dois dias depois, com uma única execução por contato e envio. Confira a possibilidade de vincular o envio futuro antes de confirmar. Prepare tudo em rascunho quando possível, peça aprovação antes de agendar e ativar, e valide o estado final. Não use API nem altere o modelo original.

## 11. Entrega final esperada
```text
Conta/lista: [observado]
Segmentação: [nome / regra / salvo]
Original: [título / modelo / assunto / remetente / aptos]
Agendamento: [data e hora / fuso / status verificado]
Repique: [fluxo / envio de origem / condição / prazo / reentrada / status]
Aprovações: [recebidas ou pendentes]
Verificações: [evidências visíveis]
Pendências: [somente o que falta, sem prometer trabalho posterior]
```

Aceite do piloto exige filtro salvo, vínculo comprovado do envio ao filtro, modelo preservado, agendamento aprovado no horário exato, fluxo aprovado com escopo e avaliação temporal corretos, prevenção de duplicidade e estado final conferido. Se qualquer item faltar, classifique a execução como parcial.

## Atualização v0.3.0 (10/12/2026)
Ordem validada: agendar o original → criar fluxo "Não visualizaram" selecionando o original agendado → Pausar → Salvar → pedir aprovação para ativar. Se o original já foi enviado, usar segmentação "Não visualizaram" daquele envio + envio pontual manual. Ver `${CLAUDE_PLUGIN_ROOT}/knowledge/playbooks/repique.md`.
