# Landing pages na Dinamize — criação validada (editor padrão)

> **Diretriz do usuário (10/12/2026): para criar ou editar landing pages, use SEMPRE o NOVO EDITOR — DINAMIZE BUILDER.** O editor padrão (Drag and Drop) descrito abaixo fica só como referência histórica; não use sem pedido explícito.

Validado na prática em 10/12/2026 (conta "conta de teste da Dinamize"), criando a LP `TREINAMENTO_Loja Exemplo Natal pre-cadastro`. Somente pela interface visível, via Claude in Chrome.

## 1. Caminho
- **Canais > Landing pages** (`#!/mkt/send/landing-page`). A lista "Minhas landing pages" mostra o status de cada LP (**Publicada** / **Não publicada**). Abaixo dela fica "Minhas URLs Amigáveis" (não mexer).
- **Nova landing page** abre o formulário `landing-page-new/`:
  - **Título** (obrigatório), **Campanha** (opcional, "Nenhuma");
  - **Data de término**: **obrigatória para salvar**. O campo não aceita digitação livre de forma confiável; use o seletor de calendário (dia + horário em passos de 5 min);
  - checkboxes "Desejo utilizar um domínio próprio…" e "Criar uma nova landing page em nome de um usuário": deixar **desmarcados** em testes;
  - botões "Editar conteúdo da landing page", Cancelar, "Salvar landing page".
- **Salvar landing page NÃO publica.** A LP aparece como "Não publicada" na lista. Publicar é outro passo, que exige confirmação explícita do usuário.

## 2. Escolha do editor
"Editar conteúdo da landing page" abre o modal "Qual editor você deseja usar?":
- **Editor padrão — DRAG AND DROP** (usado e validado);
- **NOVO EDITOR (BETA) — DINAMIZE BUILDER** (animações, códigos personalizados, temporizador; ainda não validado). [DESATUALIZADO em 11/12/2026: validado na sessão 8, ver §"Dinamize Builder" abaixo]
Os botões ficam na base de cada coluna do modal; confira a posição pela captura, pois ela muda com a altura da janela.

## 3. Modelos (editor padrão)
Categorias: Agradecimento, Atualização, Conteúdos (Oferta de conteúdo/curso), Datas Comemorativas (Black Friday 01, Dia dos Namorados 01), Oferta (Oferta de produto 01–11). Para captar com formulário ao lado do texto, **"Oferta de produto 06"** funciona bem: logo, hero com título, bloco imagem + texto, faixa escura com texto à esquerda e formulário à direita, compartilhar em redes e rodapé.

## 4. Edição dos blocos
- Clique no bloco → barra com lápis (Editar), mover, duplicar, lixeira. O painel à esquerda tem as abas **Conteúdo** e **Configurações**.
- **Texto (CKEditor no painel)**:
  - triplo clique seleciona o parágrafo e digitar troca o texto mantendo a formatação. Mas, se o parágrafo anterior acabou de mudar de tamanho, o layout se move e o triplo clique pode cair em outro parágrafo. Contorno confiável: **Ctrl+A → digitar título, Enter, parágrafos → Ctrl+A → ajustar tamanho/negrito do corpo → triplo clique no título → negrito + tamanho**;
  - tamanho de fonte na lista "Ta…" (rolar a lista com a roda do mouse); cor do texto no "A▾" (branco = último quadrado da última linha).
- **Fundo do hero**: o fundo vermelho com foto do modelo pertence à faixa. Para trocar, use as Configurações do bloco de texto: **Cor de fundo** (hex) + **Estender fundo**, o que cobre a faixa inteira.
- **Imagem**: "Trocar imagem" abre a Galeria de Imagens (Minhas Imagens, cota 45/50 nesta conta, limite de 512 kb; também "Buscar online" e "Gerar com IA"). Evite subir arquivos só para teste, porque consomem a cota.
- **Lixeira**: abre um modal da própria página ("Deseja realmente excluir este item?" → Confirmar), não um alerta do navegador. Afeta só o rascunho da LP.
- **Concluir** (canto superior direito): se restar conteúdo padrão do modelo, aparece o aviso "Existe(m) parte(s)… conteúdo padrão" com as opções Vou alterar / Continuar. Continuar volta ao formulário da LP sem salvar.
- **Preview da página** mostra desktop, celular e tablet.

## 5. Bloco Formulário
- Aba Conteúdo → **Configurar formulário** → **Seleção de Lista** (escolha a lista, por exemplo "Teste", e clique em Selecionar lista) → **Adicionar novo formulário**:
  - **Título do formulário** (use o prefixo TREINAMENTO_);
  - **Campos**: E-mail vem fixo e obrigatório. Em "Mais campos" aparecem os campos da lista (ex.: "Dados Cliente: Nome", "Dados Cliente: Data de aniversário" do tipo Data, que vira um campo DD/MM/AAAA). Marque o checkbox e, em Preenchimento, escolha **Obrigatório** com cliques no dropdown; `form_input` não altera esse select;
  - **Decisão para atualização de contato** (obrigatória): opções Não atualizar / Sempre atualizar / **Atualizar somente dados que estiverem sem conteúdo** (recomendada em teste, porque não sobrescreve dados) / Atualizar somente os marcadores;
  - Marcadores (opcional), **Mensagem de confirmação** (texto ou URL), Captcha (Nenhum), Double opt-in, Encaminhamento de dados (URL POST), **Alertas por e-mail (consomem créditos)**: deixar desmarcados em teste;
  - **Aplicar**.
- Aba Configurações do formulário: cores de fundo, borda, campos e **Botão** (Texto, Alinhamento, Cor de fundo, Cor do texto, Tamanho, Largura total).

## 6. Conferência
- Após "Salvar landing page" → modal "Landing page salva com sucesso!" → Fechar → lista: a LP aparece como **Não publicada**.
- Não publicar, não configurar domínio próprio nem URL amigável sem autorização.

## 7. Recurso criado (treinamento)
| Recurso | Nome | Estado |
|---|---|---|
| Landing page | TREINAMENTO_Loja Exemplo Natal pre-cadastro | Não publicada (término 31/12/2026) |
| Formulário da LP | TREINAMENTO_Loja Exemplo Natal pre-cadastro (Nome, E-mail, Data de aniversário, obrigatórios → lista de teste) | — |

## 8. Lacunas
- O novo editor Dinamize Builder não foi testado. [DESATUALIZADO em 11/12/2026: validado na sessão 8, ver §"Dinamize Builder"]
- O fluxo de publicação (domínio, URL amigável e o que muda após publicar) não foi validado: depende de autorização.
- Ainda não sabemos se "Data de término" pode ser removida depois de salvar.

## Dinamize Builder (validado em 10/12/2026, sessão 8)

**Conversão é irreversível.** Ao escolher DINAMIZE BUILDER em uma LP feita no editor padrão, o painel avisa: "Sua peça será convertida para uma nova versão e não será possível editá-la no editor drag and drop tradicional" (checkbox "Estou ciente" + Confirmar). Para preservar a versão original: **Opções > Duplicar** na lista (cria cópia "Não publicada" com o mesmo título), renomear a cópia e converter só a cópia.

**Rascunho automático.** Ao reabrir a edição pode aparecer "Encontramos uma landing page salva em nossos rascunhos…" com Descartar (apaga o rascunho em definitivo) ou "Continuar a edição do rascunho". Escolher sempre continuar.

**Interface do Builder (estilo GrapesJS):**
- Abas CONTEÚDO (blocos: 1/2/3 Colunas, Texto, Botão, Divisor, Imagem, Vídeo, Mapa, Formulário, Adicionar na agenda, Redes sociais, Temporizador, Código customizado, Blocos prontos), ESTILOS (Configurações com Identificador/Título/Ocultar no mobile/Classes, Espaçamento, Bordas, Tamanho, Parágrafo, Efeitos, Plano de fundo) e CAMADAS (árvore Corpo > Linha > Agregador de colunas > Coluna > blocos).
- Barra superior: seletor de dispositivo (Desktop, Tablet, Mobile paisagem, Mobile retrato), **Versões** (autosave com histórico por horário), olho (preview), engrenagem (**Configurações do documento**), desfazer/refazer, tela cheia, **Concluir**.
- Configurações do documento: Título e Descrição (SEO), Palavras-chave, Largura do conteúdo (padrão 900 px), remover sublinhado de links, Idioma (Português/Inglês/Espanhol), Google Analytics, Facebook Pixel, Google Tag Manager, Google Fonts, Fonte padrão, editores de **Javascript** e **CSS** globais (CodeMirror) + "Adicionar CDN". Botão **Inserir** aplica.
- Selecionar um elemento mostra barra com: selecionar pai (seta para cima), mover, duplicar, excluir (sem confirmação; há desfazer). O bloco Formulário tem também o lápis (abre "Adicionar novo formulário" com a mesma configuração: campos, preenchimento, marcadores, mensagem de confirmação, double opt-in, encaminhamento, alertas). Para só conferir, usar **Fechar**.
- **Arrastar blocos funciona com left_click_drag** quando o destino é uma área de conteúdo existente (ex.: meio de uma coluna); soltar em linha vazia/borda não insere.
- Código customizado abre "Insira o seu código aqui" (CodeMirror, sem autofechamento de tags). Aceita `<style>` + HTML; imagens podem vir por URL externa (CDN do cliente), sem consumir a galeria. Digitar código longo é lento (a aba fica ocupada por até ~1 min), mas completa.
- Identificador de Linha/Coluna vira `id` no HTML: serve para âncora (`href="#cadastro"`) e para CSS global (`#ar-form …{… !important}`) reestilizar o formulário.
- Plano de fundo: "x" ao lado de Imagem de fundo remove a imagem; Cor de fundo aceita hex digitado + Enter.
- **Concluir** fecha o Builder e volta ao formulário da LP; depois **Salvar landing page** (modal "Landing page salva com sucesso!"). Não publica.
- Lacunas: os selects nativos (Idioma, dispositivo) aceitaram form_input; o Temporizador não foi inserido (arrasto não encaixou) — não validado.
