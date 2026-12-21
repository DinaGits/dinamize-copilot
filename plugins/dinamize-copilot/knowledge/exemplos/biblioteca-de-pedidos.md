# Biblioteca de pedidos (exemplos em linguagem natural)

Migrado em 21/12/2026 da biblioteca de comandos da antiga extensão (`content/commands.json`). Não é um menu obrigatório: são **exemplos de pedidos** que o cliente pode fazer, com a skill responsável, o nível de ação (ver `security/execution-policy.md`, mesma lógica de `02-seguranca.md`), os pré-requisitos e quando é preciso confirmar. Os textos usam `{tela}` e `{modulo}` como marcadores: o agente os substitui pela tela e módulo reais da aba atual.

Para o agente: use esta tabela para **calibrar o nível de risco** de um pedido parecido e escolher a skill, e não como roteiro fixo.


## Marketing

### Criar e-mail no Dinamize Studio — `email-studio`  [VP]

- **Pedido de exemplo:** Crie um e-mail de [objetivo] para a marca [nome/site] no Dinamize Studio e importe como modelo na Dinamize (Em branco com código fonte). Troque textos fictícios por fatos da marca e liste as pendências.
- **Objetivo:** Ter um e-mail bonito e reutilizável. Gera o HTML no Studio e importa como modelo na Dinamize.
- **Skill(s):** `dinamize-email-campanhas`
- **Nível de ação:** 2 Preparação · **Confirmação:** Não (não envia nada)
- **Pré-requisitos:** Acesso ao Dinamize Studio
- **Telas em que faz sentido:** `studio`, `modelo-novo`, `envio-email`

### Melhorar minhas campanhas — `campanhas-melhorar`  [VP]

- **Pedido de exemplo:** Revise minhas últimas campanhas de e-mail na Dinamize e proponha melhorias de assunto, pré-header, público, frequência e conteúdo, com base nos relatórios. Só leitura e proposta.
- **Objetivo:** Aumentar abertura e cliques. Revisa assunto, público, frequência e conteúdo com base nos resultados.
- **Skill(s):** `dinamize-relatorios-crm`, `dinamize-email-campanhas`
- **Nível de ação:** 1 Consulta · **Confirmação:** Não
- **Telas em que faz sentido:** `envio-email`, `relatorio-consolidado`, `relatorio-envio`

### Criar landing page (rascunho) — `landing-page`  [VP]

- **Pedido de exemplo:** Crie uma landing page na Dinamize para [objetivo], com formulário para a lista [lista] e data de término [data]. Use o Dinamize Builder, salve sem publicar e confira que está "Não publicada". Publicar só com minha aprovação.
- **Objetivo:** Captar leads com página própria. Cria LP no Dinamize Builder e salva sem publicar.
- **Skill(s):** `dinamize-landing-pages`
- **Nível de ação:** 4 Crítica · **Confirmação:** Sim — para publicar
- **Pré-requisitos:** Lista de destino; Conteúdo/oferta
- **Telas em que faz sentido:** `landing-pages`

### Criar pop-up ou roleta (inativo) — `popup-roleta`  [VP]

- **Pedido de exemplo:** Crie um pop-up (roleta ou outro formato) para o site [site] da marca [nome] no editor de pop-ups da Dinamize. Salve como inativo e não altere regras de exibição.
- **Objetivo:** Captar contatos no site. Cria pop-up visual a partir de até 6 perguntas, sempre inativo.
- **Skill(s):** `dinamize-popup-incrivel`
- **Nível de ação:** 2 Preparação · **Confirmação:** Sim — para ativar (fora do escopo da skill)
- **Pré-requisitos:** Site cadastrado na Dinamize
- **Telas em que faz sentido:** qualquer tela


## CRM

### Avaliar minha base de contatos — `base-avaliar`  [VP]

- **Pedido de exemplo:** Faça um diagnóstico somente leitura da minha conta Dinamize (lista principal): temperatura da base, captação, dados de compra, envios recentes, automações e bloqueios. Entregue com contagens agregadas e os 3 próximos passos priorizados.
- **Objetivo:** Saber a saúde da base e os 3 próximos passos. Diagnóstico somente leitura: temperatura, captação, dados de compra, envios e bloqueios.
- **Skill(s):** `dinamize-diagnostico`
- **Nível de ação:** 1 Consulta · **Confirmação:** Não
- **Pré-requisitos:** Saber qual é a lista principal
- **Telas em que faz sentido:** `dashboard`, `segmentacao`, `conversoes`, qualquer tela

### Criar estratégia de recuperação de clientes — `recuperacao-clientes`  [VP]

- **Pedido de exemplo:** Monte uma estratégia de recuperação de clientes inativos na Dinamize para [segmento da loja]: critério de inatividade, público, sequência, oferta autorizada, frequência e métricas, conforme o playbook de reativação. Entregue o plano; execução só em rascunho.
- **Objetivo:** Trazer de volta quem parou de comprar ou engajar. Reativação de inativos sem confundir com temperatura.
- **Skill(s):** `dinamize-estrategia-crm`
- **Nível de ação:** 2 Preparação · **Confirmação:** Não (só plano)
- **Telas em que faz sentido:** `segmentacao`, `dashboard`, qualquer tela


## E-commerce

### Configurar abandono de carrinho — `carrinho-abandonado`  [DO+PV]

- **Pedido de exemplo:** Verifique se minha conta Dinamize tem lead tracking/captura de compras ativa. Se tiver, monte o fluxo de carrinho abandonado (modelo Carrinho abandonado) pausado, com sequência sugerida pelo playbook de abandono, e me peça aprovação para ativar. Se não tiver, explique o que falta.
- **Objetivo:** Recuperar vendas perdidas no checkout. Fluxo de carrinho abandonado; depende de lead tracking/captura de compras.
- **Skill(s):** `dinamize-automacoes`, `dinamize-estrategia-crm`
- **Nível de ação:** 4 Crítica · **Confirmação:** Sim — para ativar
- **Pré-requisitos:** Script de lead tracking no site; Captura de compras ativa
- **Telas em que faz sentido:** `fluxo-novo`, `fluxos`

### Identificar oportunidades de recompra — `recompra-oportunidades`  [DO+PV]

- **Pedido de exemplo:** Identifique oportunidades de recompra na minha conta Dinamize: verifique se há dados de compra (Data da última compra, RFM) e monte um plano de recompra com público, gatilho (Verificação diária), intervalo e métricas, seguindo o playbook de pós-compra. Não ative nada.
- **Objetivo:** Aumentar a recompra. Plano de recompra com base no ciclo do produto e nos dados de compra disponíveis.
- **Skill(s):** `dinamize-estrategia-crm`
- **Nível de ação:** 2 Preparação · **Confirmação:** Não (só plano)
- **Pré-requisitos:** Dados de compra (lead tracking ou importação)
- **Telas em que faz sentido:** `segmentacao-rfm`, `fluxo-novo`, `dashboard`


## Automação

### Configurar uma automação — `automacao-configurar`  [VP]

- **Pedido de exemplo:** Configure na Dinamize um fluxo de automação para [objetivo], gatilho [ex.: entrada de novos contatos], ações [ex.: e-mail de boas-vindas]. Verifique fluxos existentes para não duplicar, salve PAUSADO (Pausar → Salvar) e me peça aprovação antes de ativar.
- **Objetivo:** Automatizar uma etapa do relacionamento. Monta fluxo (gatilho, espera, ação) em rascunho pausado.
- **Skill(s):** `dinamize-automacoes`
- **Nível de ação:** 4 Crítica · **Confirmação:** Sim — para ativar
- **Pré-requisitos:** Lista definida; E-mail/modelo da ação
- **Telas em que faz sentido:** `fluxo-novo`, `fluxos`, `ia-assistente-fluxo`

### Auditar minhas automações — `automacoes-auditar`  [VP]

- **Pedido de exemplo:** Audite os fluxos de automação da minha conta Dinamize: ativos, pausados, gatilhos, ações, sobreposições e fluxos antigos de carrinho/produto (anteriores a 04/12/2023). Não altere nada; entregue achados e recomendações.
- **Objetivo:** Garantir que as automações fazem sentido. Lista fluxos ativos/pausados, gatilhos e riscos (duplicidade, antigos de carrinho).
- **Skill(s):** `dinamize-diagnostico`, `dinamize-automacoes`
- **Nível de ação:** 1 Consulta · **Confirmação:** Não
- **Telas em que faz sentido:** `fluxos`


## Campanhas

### Criar uma campanha de e-mail — `email-criar-campanha`  [VP]

- **Pedido de exemplo:** Crie na Dinamize um envio de e-mail para [objetivo/oferta], público [segmentação], data sugerida [data]. Reaproveite modelo existente, deixe em rascunho, rode a revisão pré-disparo e me peça aprovação com o resumo completo antes de agendar.
- **Objetivo:** Colocar uma campanha de e-mail de pé com segurança. Prepara o envio em rascunho, com revisão pré-disparo; agendamento só com aprovação.
- **Skill(s):** `dinamize-email-campanhas`
- **Nível de ação:** 4 Crítica · **Confirmação:** Sim — antes de agendar/enviar
- **Pré-requisitos:** Modelo de e-mail ou conteúdo; Domínio de envio validado
- **Telas em que faz sentido:** `envio-email`, `campanhas`

### Criar uma campanha de WhatsApp — `whatsapp-campanha`  [PV]

- **Pedido de exemplo:** Prepare na Dinamize uma campanha de WhatsApp para [objetivo], público [segmentação]. Verifique se há modelo aprovado e consentimento do canal; deixe pronto e me peça aprovação antes de disparar.
- **Objetivo:** Comunicar por WhatsApp com consentimento. Prepara envio pontual de WhatsApp; depende de modelo aprovado pela Meta.
- **Skill(s):** `dinamize-automacoes`
- **Nível de ação:** 4 Crítica · **Confirmação:** Sim — antes de disparar
- **Pré-requisitos:** WhatsApp Business configurado; Modelo aprovado pela Meta
- **Telas em que faz sentido:** `envio-whatsapp`

### Montar repique (reenvio para quem não abriu) — `repique`  [VP]

- **Pedido de exemplo:** Monte um repique na Dinamize para o envio [nome do envio original], para quem não visualizou após [2 dias]. O envio original precisa estar agendado e ainda não disparado. Deixe o fluxo pausado e me peça aprovação para ativar.
- **Objetivo:** Recuperar aberturas sem duplicar envio. Cria o fluxo de repique vinculado ao envio original, pausado.
- **Skill(s):** `dinamize-email-campanhas`, `dinamize-copilot`
- **Nível de ação:** 4 Crítica · **Confirmação:** Sim — para ativar o fluxo
- **Pré-requisitos:** Envio original agendado e não disparado
- **Telas em que faz sentido:** `envio-email`, `fluxo-novo`, `fluxos`


## Segmentação

### Criar uma segmentação — `segmentacao-criar`  [VP]

- **Pedido de exemplo:** Crie na Dinamize uma segmentação para: [descreva o público]. Antes, verifique se já existe filtro equivalente. Salve com nome claro e me diga a contagem de contatos aptos.
- **Objetivo:** Ter o público certo para envios e fluxos. Monta um filtro salvo com os rótulos reais da interface e confere a contagem.
- **Skill(s):** `dinamize-contatos-segmentacao`
- **Nível de ação:** 2 Preparação · **Confirmação:** Só se for editar filtro existente em uso
- **Pré-requisitos:** Lista definida
- **Telas em que faz sentido:** `segmentacao`, `segmentacao-nova`

### Separar contatos quentes — `contatos-quentes`  [VP]

- **Pedido de exemplo:** Na Dinamize, crie (ou reaproveite) a segmentação de contatos quentes pela classificação nativa Temperatura → Quentes na lista [nome da lista] e me informe a contagem por temperatura (quentes, mornos, frios).
- **Objetivo:** Falar com quem engaja (90 dias). Usa a classificação nativa Temperatura → Quentes.
- **Skill(s):** `dinamize-contatos-segmentacao`
- **Nível de ação:** 2 Preparação · **Confirmação:** Não
- **Telas em que faz sentido:** `segmentacao`, `segmentacao-nova`


## Relatórios

### Analisar resultados — `resultados-analisar`  [VP]

- **Pedido de exemplo:** Analise os resultados dos meus envios da Dinamize em [período]: entregas, aberturas, cliques, descadastros, bounces e spam, comparados com a média da conta. Marque o que é dado e o que é hipótese e traga 3 recomendações. Não exporte nada.
- **Objetivo:** Saber o que funcionou e o que melhorar. Lê relatórios e entrega análise com taxas sobre entregues e 3 recomendações.
- **Skill(s):** `dinamize-relatorios-crm`
- **Nível de ação:** 1 Consulta · **Confirmação:** Não (exportação exigiria)
- **Telas em que faz sentido:** `relatorio-consolidado`, `relatorio-envio`, `relatorio-consumo`, `campanhas`, `dashboard`


## Estratégia

### Criar uma estratégia de CRM — `estrategia-crm`  [VP]

- **Pedido de exemplo:** Quero [objetivo de negócio, ex.: aumentar recompra em 90 dias]. Monte um plano de CRM na Dinamize com público, recurso, gatilho, sequência e métricas, indicando o nível de evidência de cada parte.
- **Objetivo:** Ter uma régua de relacionamento coerente. Transforma um objetivo de negócio em plano operacional na Dinamize.
- **Skill(s):** `dinamize-estrategia-crm`
- **Nível de ação:** 2 Preparação · **Confirmação:** Não (só plano)
- **Pré-requisitos:** Segmento da loja e prazo
- **Telas em que faz sentido:** `dashboard`, qualquer tela

### Planejar campanhas sazonais — `calendario-sazonal`  [VP]

- **Pedido de exemplo:** Monte um calendário de campanhas para [período] para minha loja de [segmento] na Dinamize: datas comerciais, público, canal, peça e métrica, usando o template de plano de campanha.
- **Objetivo:** Planejar o mês/trimestre. Calendário de campanhas por data comercial.
- **Skill(s):** `dinamize-estrategia-crm`
- **Nível de ação:** 2 Preparação · **Confirmação:** Não
- **Telas em que faz sentido:** `ia-calendario`, `dashboard`, qualquer tela


## Configuração

### Importar contatos — `importar-contatos`  [VP]

- **Pedido de exemplo:** Quero importar contatos para a lista [lista] na Dinamize a partir do arquivo [nome]. Valide colunas, mapeamento e consentimento e me apresente o impacto antes do passo 3 (que inicia a importação na hora). Só importe com minha aprovação.
- **Objetivo:** Trazer a base para a Dinamize. Importação por arquivo com validação de colunas e consentimento.
- **Skill(s):** `dinamize-contatos-segmentacao`
- **Nível de ação:** 4 Crítica · **Confirmação:** Sim — antes do passo 3
- **Pré-requisitos:** Arquivo com consentimento; Lista definida
- **Telas em que faz sentido:** `importacao`, `importacao-historico`


## Aprendizado

### Abrir o menu Copilot — `menu-Copilot`  [VP]

- **Pedido de exemplo:** Copilot, abrir menu Dinamize.
- **Objetivo:** Descobrir o que o copiloto faz. Mostra o menu do copiloto e direciona para a skill certa.
- **Skill(s):** `dinamize-menu`
- **Nível de ação:** 1 Consulta · **Confirmação:** Não
- **Pré-requisitos:** Plugin Dinamize Copilot instalado no Claude
- **Telas em que faz sentido:** qualquer tela

### Explicar esta tela — `tela-explicar`  [VP]

- **Pedido de exemplo:** Estou na tela "{tela}" ({modulo}) da Dinamize. Explique para que ela serve, o que cada área faz, os cuidados e os próximos passos recomendados. Só leitura: não altere nada.
- **Objetivo:** Entender a funcionalidade antes de mexer. Explica para que serve a tela atual e o que cada área faz.
- **Skill(s):** `dinamize-copilot`
- **Nível de ação:** 1 Consulta · **Confirmação:** Não
- **Pré-requisitos:** Claude in Chrome conectado, para ler a tela
- **Telas em que faz sentido:** qualquer tela

### Orientar o preenchimento — `campos-orientar`  [VP]

- **Pedido de exemplo:** Na tela "{tela}" da Dinamize, me oriente campo a campo: o que preencher, opções recomendadas e o impacto de cada escolha. Não salve nada; eu preencho.
- **Objetivo:** Preencher corretamente na primeira vez. Explica campo a campo o que preencher e o impacto de cada opção.
- **Skill(s):** `dinamize-copilot`
- **Nível de ação:** 1 Consulta · **Confirmação:** Não
- **Telas em que faz sentido:** `segmentacao-nova`, `importacao`, `modelo-novo`, `score`, qualquer tela


## Solução de problemas

### Identificar erros de configuração — `erros-identificar`  [VP]

- **Pedido de exemplo:** Analise a tela "{tela}" da Dinamize e identifique possíveis erros de configuração, comparando com os erros e limitações conhecidos (knowledge/troubleshooting/erros-e-limitacoes.md). Não altere nada; liste o problema, a evidência e a correção sugerida.
- **Objetivo:** Encontrar o que está impedindo o resultado. Compara a configuração atual com erros e limitações conhecidos.
- **Skill(s):** `dinamize-diagnostico`, `dinamize-copilot`
- **Nível de ação:** 1 Consulta · **Confirmação:** Não
- **Telas em que faz sentido:** qualquer tela

### Colocar softbounces em descanso — `softbounce-descanso`  [VP]

- **Pedido de exemplo:** No relatório do envio [nome] da Dinamize, identifique os contatos com softbounce (Conta indisponível, Caixa cheia) e me apresente a quantidade. Aplicar a atualização cadastral (Data de descanso) só com minha aprovação.
- **Objetivo:** Proteger a reputação de envio. Aplica Data de descanso a contatos com softbounce pelo relatório de erros.
- **Skill(s):** `dinamize-relatorios-crm`
- **Nível de ação:** 4 Crítica · **Confirmação:** Sim — atualização em massa
- **Telas em que faz sentido:** `relatorio-envio`


## Atendimento

### Dúvida sobre o Dinamize Atendo — `atendo-orientar`  [PE]

- **Pedido de exemplo:** Tenho uma dúvida sobre o Dinamize Atendo: [dúvida]. Responda com base na documentação oficial (help.dinamize.com) e deixe claro o que não está validado no Dinamize Copilot. Não opere nada.
- **Objetivo:** Encaminhar dúvidas de atendimento. Orientação geral; o plugin ainda não tem base validada do Atendo.
- **Skill(s):** `dinamize-copilot`
- **Nível de ação:** 1 Consulta · **Confirmação:** Não
- **Telas em que faz sentido:** qualquer tela
