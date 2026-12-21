# 05 — Fluxos de automação: raciocínio e montagem segura

## 1. Anatomia de um fluxo
Um fluxo define quem entra, quando entra, sob quais condições, que tarefa acontece e quando termina. Gatilho identifica evento ou rotina de verificação. Condição separa pessoas aptas e não aptas. Espera representa intervalo. Tarefa produz uma ação. Reentrada determina se um contato pode passar novamente. Esses são conceitos de projeto; não implicam que todos existam com esses nomes na UI.

O exemplo oficial de recompra demonstra `Fluxos → Crie do Zero`, gatilho de navegação, tarefa de atualização e gatilho de verificação diária [D07]. A página geral de criação de fluxo [D10] não forneceu conteúdo detalhado. Portanto, não há confirmação documental nesta versão dos nomes de gatilhos de e-mail, nós de espera, condições negativas, reentrada ou seleção de envio futuro. O agente deve descobrir o recurso real, sem inventar botões.

## 2. Como abrir e mapear um fluxo
1. Localize a área Fluxos. Observe filtros de status, lista, títulos, ações de criar/editar e estados ativo/inativo. Não desative fluxos de terceiros.
2. Busque por um título equivalente ao objetivo. Se existir, examine configuração e histórico sem modificar. Se ativo, não edite sem aprovação.
3. Inicie fluxo novo somente depois de entender se o editor salva inicialmente como inativo ou se o primeiro botão já o ativa. Caso a gravação possa disparar ações, não confirme sem aprovação.
4. Defina título interno, lista e finalidade. Prefira `Repique | <título do envio original> | D+2` no piloto.
5. Inspecione tipos de gatilho. Leia descrições e campos disponíveis. Identifique se o evento é por contato, lista, envio ou data; se inclui eventos passados; se avalia continuamente ou em horário específico; se admite seleção de envio ainda não disparado.
6. Configure apenas os recursos que existam e correspondam semanticamente à regra. Não escolha “não abriu qualquer e-mail” ou “contato quente” como equivalente a não abertura daquele envio.
7. Se existir espera, confira unidade, referência de início e se é duração ou calendário. Se existir condição, confirme se é avaliada após a espera e no momento da decisão, não apenas na entrada. Se a condição tiver ramificações, identifique claramente verdadeiro/falso e saída.
8. Configure a tarefa de comunicação como e-mail, utilizando conteúdo autorizado e remetente válido. Confira público herdado do fluxo, sem selecionar toda a base como atalho. Não deixe outra tarefa ativa desnecessária.
9. Verifique regras de entrada/reentrada, limite de frequência e término. Não presuma que um fluxo com verificação diária executa uma vez apenas.
10. Revise o diagrama inteiro ou resumo. Grave somente como inativo se a UI permitir. Reabra e confira vínculos. Solicite aprovação antes de ativar.

## 3. Lógica exigida para o repique
O conjunto de destinatários deve vir do envio original específico, não do filtro de temperatura recalculado depois. O evento de entrega deve ser comprovado se a plataforma oferecer distinção entre tentativa, envio e entrega; se apenas disponibilizar enviados, isso não comprova recebimento, e é necessário verificar a semântica com o Suporte Dinamize antes de ativar. O prazo deve começar no envio original, conforme regra definida em 06. Contatos que não receberam o original não podem entrar por ausência de abertura. Verificar não abertura **depois** do prazo, não no instante de entrada. Um contato pode abrir durante a espera; a avaliação final precisa excluí-lo se houver abertura registrada. Excluir também descadastrados ou inaptos conforme controles nativos.

Lógica conceitual, não representação confirmada de nós da UI:

```text
Envio original identificado e evento elegível confirmado
  -> aguardar janela de dois dias
  -> contato continua apto? recebeu o original? sem abertura registrada?
     -> SIM: repique ainda não executado para este contato e envio?
        -> SIM: enviar repique autorizado uma vez -> encerrar
        -> NÃO: encerrar
     -> NÃO: encerrar sem repique
```

Não adicionar ramificação que envie a quem abriu. Não criar ciclo que retorna ao começo. Não usar verificação diária sem regra que impeça o mesmo destinatário de receber novamente. Não utilizar abertura de qualquer envio. Não mudar o filtro salvo para inserir uma regra de histórico; preserve a segmentação original.

## 4. Estratégias de implementação — investigar, não presumir
**A — Evento por envio + espera + condição:** se a UI permitir selecionar o envio original como origem do evento e avaliar abertura após a espera, essa é uma implementação candidata. Confirme que um agendamento futuro pode ser selecionado e que a referência permanece após o disparo. Se a UI só mostrar envios concluídos, A não está confirmada para o piloto antecipado.

**B — Verificação em data/horário com filtro de histórico do envio:** candidata apenas se existir seleção exata de recebidos e sem abertura daquele envio, restrição temporal e execução única ou controle de reentrada. Não substituir A por B se a UI não comprovar equivalência. Se exigir marcador adicional por contato, avalie impactos em outros fluxos e peça autorização; não criar silenciosamente. Um filtro de histórico pode ser dinâmico e não representar uma lista congelada.

**C — Impossibilidade de montar antes do envio:** se não houver como referenciar o original futuro, registre bloqueio e deixe o fluxo inativo/rascunho quando possível. Pergunte se o usuário aceita agendar somente o original e configurar a automação depois, ou se prefere manter ambos sem ativação. Não prometer que o agente voltará automaticamente após 48h. Não agendar outro e-mail como substituto não autorizado. Não usar API para contornar a limitação.

## 5. Exemplo documentado: recompra
O Help descreve um campo de data para última compra, atualização por integração ou navegação de confirmação, e verificação diária para comunicação posterior [D07]. Transforme em procedimento seguro: identificar se já há campo e fonte confiável; confirmar evento de compra real, não visita a página qualquer; verificar como data será registrada e atualizada; preparar gatilho e tarefa de atualização; criar verificação de prazo coerente com ciclo do negócio; testar compras fictícias e datas-limite; conferir se uma compra posterior reinicia a lógica pretendida; impedir repetição indevida; obter aprovação antes de ativar. Não use o fluxo de recompra como receita de repique: os gatilhos e eventos são diferentes.

## 6. Outros playbooks candidatos
Boas-vindas, abandono de carrinho, pós-compra, aniversário, reengajamento e atualização de campos são estratégias de marketing. A implementação depende de eventos, campos, integração, elegibilidade, janela e recursos disponíveis. Em cada caso, descubra na UI o evento real, qualidade do dado, frequência, ramificações, supressões, conteúdo e condição de saída. Não alegue suporte exato sem documentação/observação. Não habilite um fluxo de abandono sem confirmar que consegue distinguir carrinho abandonado de compra concluída.

## 7. Testes de execução
Na homologação, prepare população sintética aprovada com casos positivo/negativo. Se o sistema oferecer simulação, utilize antes de qualquer ativação. Se for necessário disparo real de teste, aprovação específica. Observe resultados e contagens do fluxo, se disponíveis. Valide uma pessoa que abriu, uma que não abriu, uma que não recebeu, uma descadastrada e uma já repicada. A ausência de abertura registrada é um indicador de tracking, não prova de que a pessoa não leu. Não reduzir a espera do fluxo de produção para testar; use cópia isolada e autorizada.

## 8. Atualização v0.3.0 (10/12/2026) — validado na interface
- No gatilho "Comportamento do contato" → "Não visualizaram", a opção "Um envio pontual específico(Não enviados)" lista apenas envios ainda não disparados; um envio já enviado não aparece (aparece em "Visualizaram"). Logo, a estratégia A da seção 4 é viável **somente** com o envio original agendado e ainda não disparado.
- Salvar fluxo o deixa ativo; para manter como rascunho, clicar **Pausar automação** antes de **Salvar automação** (validado com dois fluxos de teste).
- Detalhes completos: `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/fluxos-automacao.md` e `${CLAUDE_PLUGIN_ROOT}/knowledge/playbooks/repique.md`.
