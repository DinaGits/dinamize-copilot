# Guias rápidos (procedimentos curtos e checklists)

Migrado em 21/12/2026 dos guias da antiga extensão (`content/guides.json`), preservando passos, checklists, evidência e fonte. Cada guia é um **resumo operacional**; o procedimento completo está no arquivo indicado em *Fonte*. Em divergência, vale a fonte. As travas de segurança de `skills/dinamize-copilot/references/02-seguranca.md` continuam valendo.


## Revisão pré-disparo de e-mail — `pre-disparo`  [VP]

- **Telas relacionadas:** `envio-email`, `campanhas`
- **Fonte:** `skills/dinamize-copilot/references/04-email-modelos-envios.md`

**Passos**

1. Confirme conta, lista e envio.
2. Revise público: filtro, exclusões e número de aptos (anote o horário da leitura).
3. Confira assunto, pré-header e remetente.
4. Abra a prévia: links, personalização, descadastro, imagens.
5. Cheque envios recentes ao mesmo público (frequência).
6. Escolha "Agendar envio" — nunca "Enviar agora" sem aprovação.

**Checklist**

- [ ] Público e exclusões corretos
- [ ] Assunto e remetente revisados
- [ ] Links testados
- [ ] Link de descadastro presente
- [ ] Data, hora e fuso conferidos
- [ ] Aprovação explícita registrada

## Repique para quem não abriu — `repique`  [VP]

- **Telas relacionadas:** `envio-email`, `fluxo-novo`, `fluxos`
- **Fonte:** `skills/dinamize-copilot/references/06-piloto-repique.md`

**Passos**

1. Agende o envio original (não dispare).
2. Crie fluxo do zero → Comportamento do contato → Não visualizaram → "Um envio pontual específico (Não enviados)".
3. Selecione o envio original agendado.
4. Defina a espera (ex.: Após 2 dias).
5. Ação Enviar e-mail → Criar novo (novo assunto recomendado).
6. Pausar automação → Salvar automação → confira "Pausado" na lista.
7. Ativação só com aprovação, antes do disparo do original.

**Checklist**

- [ ] Original agendado e ainda não enviado
- [ ] Fluxo vinculado ao envio exato
- [ ] Espera definida
- [ ] Fluxo salvo como Pausado

## Salvar fluxo sem ativar — `fluxo-pausado`  [DO+VP]

- **Telas relacionadas:** `fluxo-novo`, `fluxos`
- **Fonte:** `knowledge/procedimentos/fluxos-automacao.md`

**Passos**

1. Monte gatilho, esperas e ações.
2. Clique em "Pausar automação" e confirme.
3. Confira "Tarefa pausada" nas tarefas.
4. Clique em "Salvar automação".
5. Volte à lista e confira o status Pausado.

**Checklist**

- [ ] Pausado antes de salvar
- [ ] Status Pausado na lista

## Landing page sem publicar — `landing-page-rascunho`  [VP]

- **Telas relacionadas:** `landing-pages`
- **Fonte:** `knowledge/procedimentos/landing-pages.md`

**Passos**

1. Se a LP existir no editor padrão, duplique antes (conversão para o Builder é irreversível).
2. Nova landing page: título e Data de término (pelo calendário).
3. Editar conteúdo → Dinamize Builder.
4. Bloco Formulário: lista de destino e campos obrigatórios.
5. Salve sem publicar e confira "Não publicada" na lista.
6. Se aparecer rascunho automático, escolha continuar a edição.

**Checklist**

- [ ] Data de término definida
- [ ] Formulário com lista correta
- [ ] Status Não publicada

## Pop-up inativo — `popup-inativo`  [VP]

- **Telas relacionadas:** `*`
- **Fonte:** `knowledge/procedimentos/popups-cupom-fluxo-conversao.md`

**Passos**

1. Novo pop-up: mude a Situação para Inativo antes de tudo.
2. Edite só a parte visual.
3. "O pop-up deve aparecer quando" é regra: pergunte ao usuário.
4. Salve e confira na lista (domínio expandido) a Situação Inativo.
5. Duplicar pop-up reaproveita o mesmo formulário.

**Checklist**

- [ ] Situação Inativo
- [ ] Regras não alteradas
- [ ] Cupom fictício em testes

## Importação de contatos — `importacao`  [VP]

- **Telas relacionadas:** `importacao`, `importacao-historico`
- **Fonte:** `knowledge/produto/segmentacao-e-dados.md`

**Passos**

1. Contatos > Importar → selecione a lista.
2. Passo 1: arquivo; passo 2: mapeamento de colunas para campos.
3. Revise consentimento e campos antes do passo 3.
4. Atenção: "Próximo passo" no passo 3 inicia a importação na hora.
5. Confira o Histórico de importações (status Finalizado e quantidade).

**Checklist**

- [ ] Consentimento comprovado
- [ ] Colunas mapeadas
- [ ] Aprovação antes do passo 3

## Contatos quentes por Temperatura — `segmentacao-quentes`  [DO+VP]

- **Telas relacionadas:** `segmentacao`, `segmentacao-nova`
- **Fonte:** `knowledge/produto/segmentacao-e-dados.md`

**Passos**

1. Nova segmentação → aba de comportamento → Temperatura → Quentes.
2. Salve com nome claro.
3. Confira a contagem de aptos.
4. Use no passo Público do envio ou como filtro de fluxo.

**Checklist**

- [ ] Não recalcular com janelas de abertura
- [ ] Contagem conferida

## Leitura de relatório — `analise-relatorio`  [VP]

- **Telas relacionadas:** `relatorio-envio`, `relatorio-consolidado`, `relatorio-consumo`
- **Fonte:** `knowledge/produto/relatorios-extracao-analise.md`

**Passos**

1. Anote público, entregues, abriram, clicaram, descadastros, spam e não entregues.
2. Taxa de abertura = abriram ÷ entregues; CTR = clicaram ÷ entregues; CTOR = clicaram ÷ abriram.
3. Descadastro e spam sobre entregues; bounce sobre público.
4. Compare com a média dos últimos envios do mesmo tipo (Consolidado).
5. Menos de 1.000 entregues: fale em tendência.
6. Receita só se a aba Pedidos mostrar.

**Checklist**

- [ ] Taxas sobre entregues
- [ ] Comparação com a média
- [ ] Sem exportação sem aprovação

## Do Dinamize Studio para Modelo — `studio-para-modelo`  [VP]

- **Telas relacionadas:** `studio`, `modelo-novo`
- **Fonte:** `knowledge/produto/dinamize-studio.md`

**Passos**

1. No Studio: confira a identidade da marca (uma por conta).
2. Modelos prontos ou Gerar com IA → editor → Finalizar → "Copiar código HTML".
3. Na Dinamize: Novo modelo → Em branco (com código fonte) → Código-Fonte.
4. Cole o HTML de uma vez → Concluir → Salvar modelo.
5. Troque textos fictícios e fotos por fatos e URLs reais.

**Checklist**

- [ ] Identidade não sobrescrita
- [ ] HTML colado inteiro
- [ ] Pendências listadas

## Descanso de softbounces — `softbounce-descanso`  [VP]

- **Telas relacionadas:** `relatorio-envio`
- **Fonte:** `knowledge/produto/relatorios-extracao-analise.md`

**Passos**

1. Relatório do envio → aba ERROS.
2. Softbounce = Conta indisponível e Caixa cheia (hardbounce fica fora).
3. Aplicar > Atualização cadastral → Data de descanso.
4. Só aplique com aprovação (atualização em massa).

**Checklist**

- [ ] Só softbounces selecionados
- [ ] Aprovação registrada
