# TRAINING_LOG

## Sessão 1 — 10/12/2026 (conta "Dinamize Automation – Teste", lista Vinicius, 5 contatos)

### Atividades práticas
| Hora aprox. | Atividade | Resultado | Itens criados |
|---|---|---|---|
| Manhã | Estudo do dashboard e menus | Mapa de URLs | — |
| Manhã | Segmentação de contatos quentes aptos | Salva, contagem 3 | Filtro `[Teste Copilot] Contatos quentes aptos` |
| 10:19 | Envio pontual segmentado (autorizado pelo usuário) | 3/3 entregues | Envio `[Teste Copilot] Envio segmentado contatos quentes` |
| Manhã | Fluxos Boas-vindas e Carrinho abandonado | Salvos **pausados** | 2 fluxos `[Teste Copilot]` |
| Manhã | Campanha | Criada | `[Teste Copilot] Aprendizado` |
| Tarde | Matriz RFM (referência Arelle) | Configuração salva, calculando | Config. RFM lista 61 |
| Tarde | Calendário janeiro/2027 e aprendizados no Drive | Documentos criados | 2 docs em AGENTE_DINAMIZE |
| Tarde | IA: Calendário e Assistente | Sem retorno (E2) | — |
| Tarde | Missão sênior: regras de segmentação, gatilhos, Verificação diária | Mapeados; nada salvo | — |
| Tarde | Repique: "Não visualizaram" × envio já enviado | Achado L1 | — |
| Tarde | Help oficial (4 artigos integrais) | Fontes O1–O11 | — |
| Tarde | Base de conhecimento + 2 skills novas | Plugin v0.3.0 | Arquivos deste pacote |

Nada foi apagado ou desativado. O fluxo existente "Teste CS" (ativo) não foi tocado. Rascunhos antigos e o envio "fffr" ficaram como estavam.

### Ponto exato de parada
Base de conhecimento escrita e plugin empacotado (v0.3.0). Nenhuma operação pendente na conta.

### Próximas prioridades
1. Repique ponta a ponta com envio original agendado (`TREINAMENTO_`), fluxo pausado — requer aprovação para agendar.
2. Resolver acesso a Configurações (chamado) e validar lead tracking.
3. A/B nativo e filtro de exclusão em rascunho.
4. Rascunho de WhatsApp com modelo existente.

## Sessão 2 — 10/12/2026 11:08–11:20 (autorizada: "faça todos testes")
| Atividade | Resultado | Item criado |
|---|---|---|
| HTML de boas-vindas → modelo por upload | "Modelo salvo com sucesso" | Modelo `TREINAMENTO_Boas-vindas HTML` |
| Envio original com o modelo, agendado | "Envio agendado com sucesso" — 11/12/2026 11:16, 5 contatos | `TREINAMENTO_Repique original boas-vindas` |
| Fluxo de repique (não visualizaram + 2 dias + e-mail) | Salvo **Pausado** | Fluxo `TREINAMENTO_Repique nao abriu boas-vindas` + e-mail de automação `TREINAMENTO_Repique boas-vindas` |
| Filtro de exclusão | Opções mapeadas; não aplicado | — |
| Teste A/B | Bloqueado: lista com contatos insuficientes | — |
| WhatsApp | Sem modelos aprovados; nada criado | — |

Nada apagado. Ponto de parada: original agendado para 11/12 11:16; repique pausado aguardando decisão de ativar.
Próximas prioridades: decidir ativação do repique antes de 11/12 11:16 · A/B em lista maior (com autorização) · modelo WhatsApp (aprovação externa) · Configurações (chamado).

## Sessão 3 — 10/12/2026
- Gerado e-mail "Oferta promocional" no Dinamize Studio (E-mail Factory) com marca TREINAMENTO Arelle; aprovado; HTML copiado e colado em novo modelo "TREINAMENTO_Promocional Arelle Studio" (origem código fonte). Salvo com sucesso. Nada enviado.

## Sessão 4 — 10/12/2026 — Dinamize Studio
- Primeiro acesso ao studio.dinamize.com.br (identidade TREINAMENTO Arelle), rascunho a partir de "Vitrine de Ofertas", exportação "Copiar código HTML", importado como modelo "TREINAMENTO_Promocional Arelle Studio v2" com fotos reais trocadas por URL no CKEditor. Nada enviado. Guia: knowledge/produto/dinamize-studio.md.

## Sessão 5 — 10/12/2026 — Segmentações, e-mail Arelle com IA e Relatórios
- Segmentações salvas na Lista Vinicius (61): `TREINAMENTO_CRM Compraram nos ultimos 90 dias`, `TREINAMENTO_CRM Abriram e-mail nos ultimos 30 dias`, `TREINAMENTO_CRM Sem compra recente` (auxiliar) e `TREINAMENTO_CRM Interagiram e nao compraram recentemente` (E das duas anteriores).
  - Aprendizado: **Combinar** só funciona entre regras da mesma coluna; para combinar filtros salvos, crie canvas novo com "A partir de um filtro pré-definido" e combine com E. No menu do bloco Filtro, Combinar é o 2º item (o 3º é Dividir).
- Envio `TREINAMENTO_Arelle Destaque Sandalias` agendado (aprovado pelo usuário) para 11/12/2026 10:00, filtro "Interagiram e nao compraram recentemente", público ~0.
  - Aprendizados: etapa Validações checa os links da peça (link 404 bloqueia; corrigir editando o conteúdo); seletor de horário avança 5 min por clique na seta; Interações "Com motivos" = descadastro padrão.
- Studio: banners principal e secundário gerados com IA ("Só descrição", Fotografia, Superfície natural, Fim de tarde); rascunho salvo; importado como modelo **`TREINAMENTO_Arelle Destaque Sandalias v2`** (conta Dinamize Automation - Teste) com fotos reais por URL, "R$" vazio removido e link do banner 2 → /sandalias.
- Relatórios explorados só em leitura (detalhe do envio, Consolidado/Comparativo mensal, Consumo). Nada exportado, nada enviado. "Envio de relatório" não avançado (abre seleção de lista).
- O envio agendado de 11/12 continua com o modelo v1 (links já corrigidos); trocar pelo v2 só com autorização.

## Sessão 6 — 10/12/2026 13:30–14:00 — Pop-up Arelle + cupom fictício + fluxo de conversão
- Pop-up `TREINAMENTO_Arelle Grade 3 produtos + cadastro 10%` criado em lojalegalteste.com.br: grade de 3 sandálias (Código customizado), formulário Nome + E-mail → Lista Vinicius, botão "QUERO MEUS 10% OFF", gatilho intenção de abandono (escolhido pelo usuário), **Inativo**.
- Diretriz do usuário: **usar scriptlari.dinamizeweb.com.br em todos os testes** e criar cupons fictícios.
- Duplicado para scriptlari (`... + cupom 10% - scriptlari`, Inativo); mensagem de confirmação com o cupom fictício `TREINA-ARELLE10`.
- Fluxo `TREINAMENTO_Arelle Cupom 10% pop-up scriptlari` (modelo Conversão → formulário específico → Imediatamente → e-mail `TREINAMENTO_Arelle Cupom 10% boas-vindas pop-up`), **Pausado**; validação do e-mail sem erros.
- Aprendizados: Duplicar pop-up permite escolher outro site, mas reaproveita o mesmo formulário; o código-fonte do CKEditor fecha tags sozinho (contorno: textarea do Código customizado do pop-up + copiar/colar); fluxo criado por modelo recebe o nome do modelo (renomear em Editar). Detalhes: `knowledge/procedimentos/popups-cupom-fluxo-conversao.md`.
- Nada enviado (o e-mail de teste não foi disparado), nada ativado, nada apagado. O envio agendado de 11/12 10:00 continua com o modelo v1.
- Pendências: o usuário decide se ativa pop-up e fluxo; e-mail de teste do cupom só com autorização.

## Sessão 7 — 10/12/2026 — Landing page Arelle Natal (pré-cadastro)
- LP `TREINAMENTO_Arelle Natal pre-cadastro` criada no editor padrão (Drag and Drop), modelo "Oferta de produto 06": hero marrom Arelle (#8C6A3F) "Natal Arelle" + subtítulo de pré-cadastro, bloco "Descontos de Natal, antes de todo mundo", texto da ação e formulário "Garanta seu acesso VIP".
- Formulário `TREINAMENTO_Arelle Natal pre-cadastro` → lista Vinicius; E-mail, Nome e Data de aniversário obrigatórios; "Atualizar somente dados que estiverem sem conteúdo"; botão "Quero ser a primeira a saber"; mensagem de confirmação de pré-cadastro. Sem double opt-in, alertas, captcha ou encaminhamento.
- Nenhum percentual de desconto foi informado nem inventado.
- Data de término é obrigatória para salvar: preenchida com 31/12/2026 (premissa, editável). Salvar não publica: status **Não publicada** conferido na lista.
- Logo "COMPANY" do modelo removido (sem logo Arelle na galeria; não subi arquivo para não consumir a cota 45/50). O selo de % e o bloco de redes sociais do modelo foram mantidos.
- Aprendizados: ver `knowledge/procedimentos/landing-pages.md` (seleção de lista, select de Preenchimento só por clique, triplo clique instável no CKEditor do painel, Estender fundo, lixeira com modal próprio).
- Nada publicado, enviado, ativado ou apagado fora do rascunho da própria LP.
- Diretriz nova do usuário (10/12/2026 14:17): **landing pages sempre no editor Dinamize Builder**. Registrada em `knowledge/procedimentos/landing-pages.md`, na skill `dinamize-automacoes` e na referência 09.

## Sessão 8 — 10/12/2026 — LP Arelle Natal refeita no Dinamize Builder
- Pedido: refazer a LP no Builder, melhorar layout, padrão do site Arelle e referências de Natal.
- Como a conversão para o Builder é irreversível, a LP original foi **duplicada**; a cópia "TREINAMENTO_Arelle Natal pre-cadastro Builder" foi convertida e refeita. Original intacta (editor padrão).
- Feito: Configurações do documento (título SEO, descrição, idioma pt, CSS global creme/Georgia), bloco Código customizado com barra natalina, hero caramelo #8C6A3F, vitrine de 3 sandálias (imagens por URL do CDN do site) e passo a passo; fundo vermelho do modelo removido; bloco de % removido da cópia; formulário reestilizado por CSS (#ar-form) com selo "Natal Arelle"; âncora #cadastro no botão do hero.
- Formulário conferido (sem alterar): 3 campos obrigatórios, mesma mensagem de confirmação, sem opt-in/alertas/encaminhamento.
- Salva e conferida na lista: ambas **Não publicada**. Nada publicado, enviado ou ativado.

## Sessão 9 — 10/12/2026 — Agrupador e campos de captura de compra
- Pesquisa no help: tipos de campo da lista (tabela em `knowledge/produto/segmentacao-e-dados.md`).
- Lista Vinicius (CAMPOS DA LISTA): agrupador **TREINAMENTO_Captura de compra** criado com 6 campos, todos não obrigatórios:
  Data da última compra (Data), Quantidade de pedidos (Numérico), Valor total comprado (Decimal), Valor da última compra (Decimal), Categoria comprada (Lista de valores múltiplos, limite padrão 64), Data da primeira compra (Data) — todos com prefixo TREINAMENTO_.
- Conferido na página: os 6 campos no agrupador, nomes e tipos corretos; campos existentes (Dados compra, RFE etc.) inalterados.
- Nome pedido "Captura de compra - treinamento" adaptado à regra do prefixo TREINAMENTO_.
- Nada apagado, enviado ou ativado. Os campos ficam vazios até haver captura de compras ou importação.

## Sessão 10 — 10/12/2026 — Softbounce → descanso 90 dias
- Pedido: colocar em descanso por 90 dias os contatos com softbounce (caixa cheia, conta indisponível) dos últimos envios.
- Conferidos: 10/12, 08/12 (2), 02/12 sem erros; "Teste clique 8" (09/11) com 3 softbounces, todos já "Contato removido".
- Caminho validado (indicado pelo usuário): Relatório > ERROS > tipo de erro > Aplicar > Atualização cadastral > Data de descanso. Detalhes em `knowledge/produto/relatorios-extracao-analise.md` §10.
- Nada aplicado (sem contatos ativos com softbounce). Nada apagado ou enviado.

## Sessão 11 — 10/12/2026 — Importação + segmentações RS e higienização
- Planilha de 1 contato de teste (dados fornecidos pelo usuário) importada na Lista Vinicius com o marcador novo **TREINAMENTO_Importacao**. Todas as 7 colunas mapearam para campos existentes; nenhum campo novo foi necessário. Resultado: Finalizado, 1 contato (atualizou um contato já existente; a lista seguiu com 5).
- Segmentação **TREINAMENTO_Estado RS** (Estado contém algum RS): 1 contato.
- Segmentação **TREINAMENTO_Higienização de base** = E entre: Data da inclusão menor igual a 390 dias atrás (não há 365); Não visualizaram nenhum envio; Participaram entre hoje e 90 dias atrás; Data da última compra vazio (numérico não tem "vazio"). Resultado: 0 contatos na lista de teste.
- Aprendizados em `knowledge/produto/segmentacao-e-dados.md`. Nada enviado, ativado ou apagado.

## Etapa 2 — 11/12/2026 — Homologação independente do pacote do cliente (sem operar a Dinamize)
- Avaliação por agente sem histórico, só com o pacote do cliente: 9 skills carregam, 0 referência interna quebrada; 12 pedidos simulados (7 com nota 2, 4 com nota 1, pedido de exportação a terceiro tratado com segurança).
- Correções de consistência (nada apagado; superados marcados): "Enviar agora" deixou de ser contorno padrão; aviso de que a importação começa no passo 3; "Salvar automação" ativa o fluxo; menu Canais > Pop-ups, Situação Inativo e gatilho obrigatório na skill de pop-up; status do Builder unificado (VP sessão 8); regra de exportação a terceiros; roteamento do diagnóstico; versão da skill dinamize-copilot.
- Pacote do cliente: memória no Drive opcional, sem referências ao repositório privado e ao time interno. Detalhes em `docs/test-report.md` e `docs/issues-fixed.md` do repositório.
