# Mapa de telas da Dinamize (rotas, dicas e alertas por tela)

Migrado em 21/12/2026 do mapa de telas da antiga extensão de navegador (`content/routes.json`, versão 0.2.1), preservando todos os campos. Serve para o agente **reconhecer a tela atual pela URL**, saber o que ela faz e quais cuidados valem ali, sem redescobrir a interface. Códigos de evidência: ver `KNOWLEDGE_INDEX.md` (VP, DO, PV, IN, ND, PE). A evidência de cada tela vale para o mapeamento da rota; cada dica/alerta traz a sua.

Como usar: compare a URL da aba (host + fragmento `#!/...`) com a coluna **Padrão da rota** (expressão regular sobre o fragmento). A tela mais específica vence; `painel` e `studio` são genéricas. Os pedidos relacionados estão em `knowledge/exemplos/biblioteca-de-pedidos.md`; os procedimentos curtos, em `knowledge/procedimentos/guias-rapidos.md`.


## Início (marketing)

### Dashboard — `dashboard`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/dash`
- **Para que serve:** Visão geral da conta: funil de vendas e indicadores.
- **Dicas:**
  - O funil de vendas fica zerado quando a conta não tem captura de compras (lead tracking). [VP]
- **Pedidos úteis aqui:** `base-avaliar`, `estrategia-crm`, `resultados-analisar`, `menu-Copilot`


## Contatos (marketing)

### Nova segmentação — `segmentacao-nova`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/contact/segmentation-new/`
- **Para que serve:** Construtor de filtro com abas de dados, comportamento e conversões.
- **Dicas:**
  - Contato quente = Temperatura → Quentes (visualizou ≥1 e-mail nos últimos 90 dias). Mornos 91–180, frios > 180. [DO+VP]
  - Combinar condições salva o filtro: confira o nome antes. [VP]
- **Alertas:**
  - (info) Antes de criar, procure um filtro equivalente já salvo (compare condições, não só o nome). [VP]
- **Guias rápidos:** Contatos quentes por Temperatura (`segmentacao-quentes`)
- **Pedidos úteis aqui:** `segmentacao-criar`, `contatos-quentes`, `campos-orientar`

### Matriz RFM — `segmentacao-rfm`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/contact/segmentation-rfm/`
- **Para que serve:** Configuração da matriz Recência, Frequência e Valor.
- **Dicas:**
  - Os grupos RFM só têm dados com captura de compras ativa. [DO+PV]
- **Pedidos úteis aqui:** `recompra-oportunidades`, `base-avaliar`

### Segmentações da lista — `segmentacao`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/contact/segmentation/`
- **Para que serve:** Lista de filtros salvos da lista de contatos.
- **Dicas:**
  - Editar um filtro usado por automação ativa muda o público dela: trate como alteração com confirmação. [VP]
- **Elementos de interface citados:** “Nova segmentação” [PE]
- **Guias rápidos:** Contatos quentes por Temperatura (`segmentacao-quentes`)
- **Pedidos úteis aqui:** `segmentacao-criar`, `contatos-quentes`, `base-avaliar`

### Conversões — `conversoes`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/contact/integrationsList/`
- **Para que serve:** Contatos convertidos por formulário/integração, com status.
- **Alertas:**
  - (warning) "Exportar contatos" é ação crítica (nível 4): exige aprovação explícita. [VP]
- **Pedidos úteis aqui:** `erros-identificar`, `base-avaliar`

### Score — `score`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/contact/score/`
- **Para que serve:** Configurações de pontuação de contatos.
- **Pedidos úteis aqui:** `tela-explicar`, `campos-orientar`

### Histórico de importações — `importacao-historico`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/contact/import-list/`
- **Para que serve:** Status e quantidade de cada importação.
- **Pedidos úteis aqui:** `importar-contatos`, `erros-identificar`

### Importar contatos — `importacao`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/contact/import/`
- **Para que serve:** Importação de contatos por arquivo em 3 passos.
- **Alertas:**
  - (warning) "Próximo passo" no passo 3 inicia a importação na hora, sem tela de resumo. Revise mapeamento e consentimento antes. [VP]
- **Guias rápidos:** Importação de contatos (`importacao`)
- **Pedidos úteis aqui:** `importar-contatos`, `campos-orientar`


## Envios (marketing)

### Envios de e-mail — `envio-email`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/send/\?t=email`
- **Para que serve:** Envios pontuais de e-mail: criação, público, agendamento.
- **Dicas:**
  - Público pode usar todos, marcador, temperatura, filtro, importação ou matriz RFM, com filtro de exclusão. [VP]
  - Teste A/B aceita até 6 versões. [DO]
- **Alertas:**
  - (warning) Agendar ou enviar é ação crítica: confirme público, assunto, remetente, data e fuso antes. [VP]
  - (info) Repique por não abertura precisa ser montado ANTES do disparo do envio original. [VP]
- **Guias rápidos:** Revisão pré-disparo de e-mail (`pre-disparo`), Repique para quem não abriu (`repique`)
- **Pedidos úteis aqui:** `email-criar-campanha`, `repique`, `campanhas-melhorar`, `email-studio`

### Envios de SMS — `envio-sms`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/send/\?t=sms`
- **Para que serve:** Envios de SMS.
- **Alertas:**
  - (warning) Disparo de SMS é ação crítica e exige consentimento do canal. [DO]
- **Pedidos úteis aqui:** `tela-explicar`, `estrategia-crm`

### WhatsApp — `envio-whatsapp`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/send/\?t=whatsapp`
- **Para que serve:** Envio pontual, gerenciamento de modelos e ícone no site.
- **Dicas:**
  - Sem modelo aprovado pela Meta não há disparo. [VP]
- **Pedidos úteis aqui:** `whatsapp-campanha`, `tela-explicar`

### Web Push — `envio-push`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/send/\?t=push`
- **Para que serve:** Envios de Web Push.
- **Pedidos úteis aqui:** `tela-explicar`

### Novo modelo de e-mail — `modelo-novo`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/send/models-new`
- **Para que serve:** Criação de modelo (inclui "Em branco (com código fonte)").
- **Dicas:**
  - Para HTML do Studio: Em branco (com código fonte) → Código-Fonte → colar → Concluir → Salvar modelo. [VP]
  - O código-fonte do CKEditor fecha tags enquanto se digita: cole o HTML inteiro de uma vez. [VP]
- **Guias rápidos:** Do Dinamize Studio para Modelo (`studio-para-modelo`)
- **Pedidos úteis aqui:** `email-studio`, `email-criar-campanha`

### Campanhas — `campanhas`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/send/campaign`
- **Para que serve:** Agrupador de envios.
- **Pedidos úteis aqui:** `email-criar-campanha`, `resultados-analisar`


## Automação (marketing)

### Novo fluxo — `fluxo-novo`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/send/workflow/new(?:/|[?#]|$)`
- **Para que serve:** Escolha de modelo de fluxo ou "Crie do zero".
- **Dicas:**
  - Modelos: Crie do zero, Boas-vindas, Aniversário, Conversão, Carrinho abandonado, Produto visitado, Produtos de interesse, Recompra. [VP]
  - Fluxos não são retroativos. [DO]
- **Alertas:**
  - (warning) Salvar automação = ATIVA. Para rascunho clique primeiro em "Pausar automação" e só depois em "Salvar automação". [DO+VP]
- **Elementos de interface citados:** “Pausar automação” [VP]; “Salvar automação” [VP]
- **Guias rápidos:** Salvar fluxo sem ativar (`fluxo-pausado`), Repique para quem não abriu (`repique`)
- **Pedidos úteis aqui:** `automacao-configurar`, `carrinho-abandonado`, `recompra-oportunidades`, `repique`

### Fluxos de automação — `fluxos`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/send/workflow(?:/|[?#]|$)`
- **Para que serve:** Lista e edição de fluxos.
- **Dicas:**
  - Restrições de fim de semana/horário não valem para o gatilho Verificação diária. [VP]
- **Alertas:**
  - (warning) Salvar automação = ATIVA. Pausar → Salvar para manter como rascunho. [DO+VP]
- **Elementos de interface citados:** “Pausar automação” [VP]; “Salvar automação” [VP]
- **Guias rápidos:** Salvar fluxo sem ativar (`fluxo-pausado`)
- **Pedidos úteis aqui:** `automacoes-auditar`, `automacao-configurar`, `repique`


## Captação (marketing)

### Landing pages — `landing-pages`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/send/landing-page`
- **Para que serve:** Lista de landing pages (Publicada / Não publicada).
- **Dicas:**
  - Data de término é obrigatória para salvar. [VP]
  - Use o editor Dinamize Builder (diretriz interna). [VP]
- **Alertas:**
  - (warning) Converter para o Dinamize Builder é irreversível: duplique a LP antes (Opções > Duplicar). [VP]
  - (info) Salvar não publica; publicar é ação crítica. [VP]
- **Guias rápidos:** Landing page sem publicar (`landing-page-rascunho`)
- **Pedidos úteis aqui:** `landing-page`, `tela-explicar`


## Integrações (marketing)

### Webhooks — `webhooks`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/webhooks`
- **Para que serve:** Webhooks por lista.
- **Alertas:**
  - (warning) Um "Salvar" pode ativar o webhook: trate como ação crítica. [IN]
- **Pedidos úteis aqui:** `tela-explicar`, `erros-identificar`


## Relatórios (marketing)

### Relatório de consumo — `relatorio-consumo`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/report/extract`
- **Para que serve:** Consumo por canal, período, campanha, equipe, usuário e lista.
- **Guias rápidos:** Leitura de relatório (`analise-relatorio`)
- **Pedidos úteis aqui:** `resultados-analisar`

### Relatório consolidado — `relatorio-consolidado`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/report/(preview-)?consolidated`
- **Para que serve:** Pontuais, automação, comparativo mensal, descadastros.
- **Guias rápidos:** Leitura de relatório (`analise-relatorio`)
- **Pedidos úteis aqui:** `resultados-analisar`, `campanhas-melhorar`

### Relatório do envio — `relatorio-envio`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/report/(send|action)/`
- **Para que serve:** Detalhe do envio: resumo, links, erros, pedidos.
- **Dicas:**
  - Calcule taxas sobre entregues; com menos de 1.000 entregues fale em tendência. [VP]
- **Alertas:**
  - (warning) Download, CSV e Exportar contatos exigem aprovação explícita. [VP]
- **Guias rápidos:** Leitura de relatório (`analise-relatorio`), Descanso de softbounces (`softbounce-descanso`)
- **Pedidos úteis aqui:** `resultados-analisar`, `softbounce-descanso`, `campanhas-melhorar`


## IA (marketing)

### Calendário inteligente — `ia-calendario`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/ia/calendario-inteligente`
- **Para que serve:** Sugestão de calendário por IA.
- **Alertas:**
  - (info) Erro conhecido E2: pode rodar 40–90 s sem retorno. Alternativa: plano manual com o comando Calendário sazonal. [VP]
- **Pedidos úteis aqui:** `calendario-sazonal`

### Assistente de fluxo — `ia-assistente-fluxo`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/ia/assistente-fluxo`
- **Para que serve:** Sugestão de fluxo por IA.
- **Alertas:**
  - (info) Erro conhecido E2: pode não retornar. Monte o fluxo pelo comando Configurar automação. [VP]
- **Pedidos úteis aqui:** `automacao-configurar`


## Configurações (marketing)

### Configurações — `configuracoes`  [VP]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `^#!/mkt/config`
- **Para que serve:** Integrações, sites, lead tracking, campos.
- **Alertas:**
  - (info) Erro conhecido E1: em algumas contas abre em branco. Abra chamado em Ajuda > Chamados. [VP]
  - (warning) Domínio, DKIM, SPF, DNS e permissões são ações críticas. [VP]
- **Pedidos úteis aqui:** `erros-identificar`, `tela-explicar`


## Dinamize Studio (studio)

### Dinamize Studio — `studio`  [VP]

- **Host:** `studio.dinamize.com.br` · **Padrão da rota:** `.*`
- **Para que serve:** Gerador de HTML de e-mail com IA; o HTML vai para Modelos na Dinamize.
- **Dicas:**
  - Identidade (marca e cores) é uma por conta: não sobrescreva sem autorização. [VP]
  - Finalizar → "Copiar código HTML" e cole imediatamente na Dinamize. [VP]
- **Guias rápidos:** Do Dinamize Studio para Modelo (`studio-para-modelo`)
- **Pedidos úteis aqui:** `email-studio`


## Painel (marketing)

### Painel Dinamize Marketing — `painel`  [PE]

- **Host:** `panel.dinamize.com` · **Padrão da rota:** `.*`
- **Para que serve:** Tela ainda não mapeada no Dinamize Copilot.
- **Pedidos úteis aqui:** `tela-explicar`, `menu-Copilot`, `base-avaliar`
