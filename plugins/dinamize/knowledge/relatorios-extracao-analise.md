# Relatórios de envio — como extrair e como analisar

Validado na interface em 10/12/2026 (conta de treinamento "Dinamize Automation - Teste"). Níveis: ver `KNOWLEDGE_INDEX.md`.
Regra de segurança: **ver e ler é livre; Download, Download CSV, Exportar contatos e Envio de relatório são exportação/envio → peça confirmação explícita antes, descrevendo o que sai e para onde.** Nunca copie e-mails ou nomes de contatos para documentação, memória ou resposta.

## 1. Onde fica cada relatório [VP]
Menu **Relatórios** (lateral): E-mail · SMS · WhatsApp · Web Push · Landing pages · Consumo · Consolidado · Envio de relatório · Sites · SEO.

| Pergunta do cliente | Onde abrir |
|---|---|
| "Como foi o envio X?" | Relatórios > E-mail > linha do envio > **Ação: Selecione > Relatório** |
| "Como foram os envios do mês / da campanha?" | Relatórios > **Consolidado** |
| "Quanto consumi de contatos/envios?" | Relatórios > **Consumo** |
| "Quando enviei o quê?" | Relatórios > E-mail > **Visualizar como**: Lista / Calendário semanal / Calendário mensal |

## 2. Lista de envios (Relatórios > E-mail) [VP]
URL: `#!/mkt/report/send/?t=email`
- Colunas: Envio (data/hora), Nome, Situação (Agendado · Finalizado · Não agendado), Público, Ação.
- Filtro por título ou palavra-chave; caixa "Não mostrar envios recorrentes" (marcada por padrão); **Opções avançadas**.
- A tela se atualiza sozinha (contador "Tempo para atualização da tela 02:00").
- Menu **Ação**: Editar · Relatório · Compartilhar · Duplicar envio.
- Paginação 10/25/100/250 itens.
- "Público ~N" com til = estimativa de envio ainda agendado.

## 3. Relatório de um envio (Detalhe do envio) [VP]
URL: `#!/mkt/report/action/<id>`
Cabeçalho: miniatura da peça, Assunto, Remetente, Data de envio, Data final, Status, Lista, Público. Botões **Download** (exporta — confirmar) e **Outros relatórios** (busca rápida para trocar de envio, sem sair da página).

| Aba | Subabas / conteúdo | Use para |
|---|---|---|
| **RESUMO** | Funil "Entregas e performance": Entregues %, Abriram %, Clicaram %; Pedidos de descadastro; Denúncias de spam; E-mails não entregues. Visão "Gráficos individuais" ou "Funil de performance". Detalhe do público (lista, filtros usados, público, contatos em descanso). Detalhes do envio (campanha, remetente, domínio, SPF/CNAME/DKIM, velocidade, tentativas 36 h, opt-out). **Pontuação da peça** (anti-spam, com motivos e "Simular") | Diagnóstico geral e entregabilidade |
| **CONTATOS** | Público · Visualizaram · Clicaram · Erros · Descadastraram; busca por e-mail; **Exportar contatos** (confirmar); "Calcular total de contatos"; "Aplicar" ação em lote (não usar sem autorização) | Montar público de repique/remarketing, auditar erros |
| **COMPORTAMENTO** | Cronologia (aberturas e cliques por hora ou por dia da semana) · Mapa de clique · Pós-clique · Pedidos · Descadastros · Dispositivos | Melhor horário, onde clicam, receita atribuída |
| **LINKS** | Mensagem · Compartilhamentos · Siga-nos; tabela Link / Total de contatos / Total de cliques; **Download CSV** (confirmar) | Qual CTA/produto puxou cliques |
| **DOMÍNIOS** | Enviados · Visualizaram · Erros; Domínio / Total / Representatividade % | Concentração por provedor (Gmail, Hotmail…) → velocidade de envio |
| **GEORREFERÊNCIA** | Mapa "Onde seu envio foi visualizado" | Praças com mais engajamento |
| **ERROS** | Bounces e motivos | Higiene de base |

Abas sem dado mostram "Dados insuficientes para geração de relatório" — não é erro.

## 4. Consolidado [VP]
URL: `#!/mkt/report/consolidated` → resultado em `#!/mkt/report/preview-consolidated`.
Tipo: Consolidado de E-mail / SMS / WhatsApp. Modos:
- **Envios pontuais** — escolha envios e "Visualizar".
- **Envios incrementais (automação)** — fluxos.
- **Personalizado** (campanhas, listas, usuários…).
- **Comparativo mensal** — filtros Campanha(s), Lista, Usuário, Equipe, Domínios, Mês/Ano (+ "Não mostrar envios recorrentes"). Dica da tela: use uma fonte só ou combine campos. Sem envios no mês → "Não há dados para comparar neste período."
- **Descadastros**.

## 5. Consumo [VP]
URL: `#!/mkt/report/extract`. Barras de consumo de Contatos e de Envios; filtros Consumo de (E-mail…), Período dos envios, Campanhas, Equipe, Usuário, Lista de contatos, "Agrupar por listas", Filtrar. Use em conversa de contrato/plano.

## 6. Envio de relatório [PV]
Abre "Seleção de Lista" ao entrar. Parece agendar/enviar relatório a destinatários — **não avançar sem autorização** (envia comunicação). Pendente documentar o restante.

## 7. Como extrair (passo a passo)
1. Relatórios > E-mail; filtre pelo nome; "Visualizar como: Lista".
2. Ação > Relatório do envio.
3. Leia RESUMO → anote Público, Entregues, Abriram, Clicaram, descadastros, spam, não entregues.
4. LINKS → cliques por link; COMPORTAMENTO > Cronologia → hora de pico; Pedidos → receita (se a loja estiver integrada).
5. Para vários envios: Consolidado (Envios pontuais ou Comparativo mensal).
6. Só exporte (Download / Download CSV / Exportar contatos) com confirmação; arquivos podem conter dados pessoais — não os cole na resposta.

## 8. Como analisar (método do agente)
**Fórmulas** (calcule sobre entregues, não sobre público):
- Taxa de entrega = entregues ÷ público.
- Taxa de abertura = abriram ÷ entregues.
- CTR = clicaram ÷ entregues · CTOR = clicaram ÷ abriram.
- Descadastro = descadastros ÷ entregues · Spam = denúncias ÷ entregues · Bounce = não entregues ÷ público.
- Receita por e-mail entregue = receita (Pedidos) ÷ entregues.

**Leitura (referências de mercado para e-commerce BR — IN, ajuste ao histórico do cliente):**
| Sinal | Alerta | Ação |
|---|---|---|
| Entrega < 97% ou bounce > 2% | base suja/domínio | Higienizar (Contatos > erros), revisar SPF/DKIM/CNAME |
| Spam > 0,1% | reputação | Reduzir frequência, segmentar quentes, conferir opt-in |
| Descadastro > 0,5% | cansaço/irrelevância | Segmentar por temperatura/RFM, espaçar envios |
| Abertura baixa com entrega ok | assunto/remetente/horário | Teste A/B de assunto; usar hora de pico da Cronologia |
| Abertura ok, CTOR baixo | peça/oferta | Menos CTAs, produto mais relevante, CTA acima da dobra; ver LINKS |
| Cliques ok, sem pedidos | site/oferta | Conferir links e landing, frete/preço; Pós-clique |
| Um domínio > 60% | concentração | Velocidade "otimizada pelo sistema" |
| Pontuação da peça baixa | anti-spam | Seguir "Motivos da pontuação" (HTML curto, só imagem etc.) |

Regras: amostra < 1.000 entregues → falar em tendência, não em conclusão; comparar sempre com a média dos últimos envios do mesmo tipo (Consolidado); nunca inventar receita — só o que a aba Pedidos mostra.

**Formato de entrega ao cliente:** 1) números-chave em tabela; 2) 3 achados; 3) 3 próximas ações na Dinamize (repique para "não abriram" via CONTATOS, segmento de quem clicou e não comprou, ajuste de horário).

## 9. Execução de referência (10/12/2026)
Envio "[Teste Copilot] Envio segmentado contatos quentes": público 3, entregues 100%, abertura 0%, cliques 0, SPF/CNAME/DKIM validados, pontuação da peça penalizada por "HTML entre 1200–1600 caracteres / muito pequeno, com uma imagem com link". Comparativo mensal (usuário Vinicius Alves, ago/2026): sem dados. Nada exportado, nada enviado.

## 10. Descanso de contatos com softbounce (validado em 10/12/2026, sessão 10) [VP]
- Softbounce = erros temporários: **Conta indisponível** e **Caixa cheia**. Conta inválida e Domínio inválido são hardbounce (fora da regra de descanso).
- Caminho (indicado pelo usuário e conferido): Relatório do envio > aba **ERROS** > ícone de pessoas na linha do tipo de erro → modal "Erros - <tipo>" com os contatos daquele erro.
- No rodapé do modal: **Aplicar > Atualização cadastral** → "Selecione os itens que deseja realizar a ação" + "Selecionar tudo desta página / de todas as páginas" + Aplicar/Cancelar. Edição em massa: escolher o campo **Data de descanso** e informar a data final (hoje + 90 dias). É alteração em massa: confirmar escopo antes de Aplicar.
- A aba CONTATOS > ERROS do relatório lista todos os erros juntos, sem o motivo por contato; usar a aba ERROS para separar por tipo.
- Contatos marcados "(Contato removido)" já saíram da base; não há o que atualizar neles.
- O perfil do contato não tem opção de descanso. A aba "Descanso de base" da lista só tem a opção "Se o contato interagir com algum de meus envios, desejo removê-lo do descanso".
- Execução de referência: "Teste clique 8" (09/11/2026) teve 2 Conta indisponível + 1 Caixa cheia, todos já removidos → nada aplicado. Envios de 10/12, 08/12 (2) e 02/12 sem erros.
