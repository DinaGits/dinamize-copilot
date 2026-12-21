# Dinamize Studio — guia operacional (gerar HTML de e-mail e importar como modelo)

> Sistema oficial para criar o HTML de e-mails: **https://studio.dinamize.com.br/novo-email** (BETA).
> Validado na interface em 10/12/2026 [VP]. Opere só pelo Claude in Chrome, sem JavaScript, console ou API.
> O artefato "Dinamize E-mail Factory" (claude.ai) é um protótipo antigo. Para HTML de e-mail use **este** sistema.

## 1. Quando usar
- O usuário pede um e-mail novo (promocional, lançamento, boas-vindas, carrinho, newsletter etc.) para subir em **Canais > E-mail > Modelos**.
- O usuário pede "chame o Studio", "gere o HTML", "crie o e-mail e importe como modelo".
- Não use para pop-ups visuais com roleta: o Studio tem menu de Pop-ups e Roletas (seção Captura), mas a skill `dinamize-popup-incrivel` continua sendo o caminho padrão do plugin.

## 2. Decida o cenário antes de começar
Abra `https://studio.dinamize.com.br/novo-email` e olhe a tela:

| O que aparece | Cenário | Vá para |
|---|---|---|
| "Vamos começar pela sua marca", Etapa 1 de 3 | **Primeiro acesso** (identidade não configurada) | Seção 3 |
| "Como você quer começar?", menu lateral (Página inicial, Gerar com IA, Novo e-mail, Meus e-mails…) | **Já configurado** | Seção 4 |

Antes de criar, confira em **Marca > Identidade visual** se a marca configurada é a do cliente certo. Há **uma única identidade por conta Studio**, e ela vale para todos os e-mails novos. Se for outra marca, **não sobrescreva sem autorização explícita**: informe ao usuário e pergunte.

## 3. Primeiro acesso (onboarding em 3 etapas)
Ao lado de cada etapa existe uma "Prévia ao vivo", que atualiza a cada ajuste.

### Etapa 1 — Marca e cores
1. **Logo da marca** (opcional): botão "Enviar", PNG ou SVG até 2 MB. Ao enviar, as cores são lidas do arquivo. Sem logo, o Studio usa o nome em texto.
2. **Site da empresa** (obrigatório): digite o domínio e clique em "Buscar no site". Ele preenche o nome e completa a paleta.
   - Se o site bloquear, aparece "Não conseguimos ler a identidade visual desse site" / "Esse site bloqueia leitura automática". Nesse caso preencha à mão (aconteceu com loja-exemplo.com.br).
3. **Nome da empresa**: aparece no topo do e-mail. Em teste, use o prefixo `TREINAMENTO`.
4. **Seis cores em HEX**: Cor primária, Cor dos botões, Cor dos textos, Fundo do topo, Fundo do rodapé, Fundo diferenciais.
   - Para editar: triple-click no campo HEX, digite e dê Tab.
5. Clique em "Continuar". "Pular por agora" também é possível, mas os e-mails saem genéricos.

### Etapa 2 — Estilo
- Sliders: Tamanho do logo (px), Textos no desktop (%), Textos no mobile (%), Arredondamento (%).
- Fonte, uma entre 10 seguras para e-mail: Arial, Helvetica, Verdana, Tahoma, Trebuchet MS, Lucida Sans Unicode, Georgia, Times New Roman, Courier New, Comic Sans MS. Para marcas premium ou de moda, Georgia funciona bem.
- Formatação dos títulos: Negrito e/ou Sublinhado.
- Preferência de cor de fundo: Branco (o mais seguro), Off-white ou Escuro (exige imagens claras).
- Clique em "Continuar".

### Etapa 3 — Topo e rodapé
- **Topo do e-mail**, 5 opções: Logo + menu, Logo centralizado, Faixa de destaque, Menu à esquerda, Só o logo.
  - Links do menu: até 6 itens. Item com nome precisa de link; item em branco não aparece.
- **Rodapé e redes**, 5 opções: Centralizado, Alinhado à esquerda, Redes no topo, Duas colunas, Compacto.
- **Assinatura do rodapé**: uma frase curta.
- **Redes sociais**: Instagram, Facebook, YouTube, WhatsApp, LinkedIn, X, TikTok. Preencha só as que existem; não invente perfis.
- Clique em "Salvar e ir para a página inicial". O toast "Identidade salva. Ela entra automaticamente nos próximos e-mails." confirma o salvamento.

Daqui em diante, siga a Seção 4.

## 4. Já configurado — criar o e-mail
Página inicial ("Como você quer começar?"), com três caminhos:

### 4A. Modelos prontos (recomendado, previsível)
- São 33 modelos, filtráveis por E-commerce (17), Conteúdo (6) e Institucional (10), com busca por tema.
  - Exemplos: Lançamento de Coleção, Vitrine de Ofertas (promoção), Black Friday, Volte ao seu carrinho, Newsletter Semanal, Digest do Blog, Comunicado Corporativo, Convite para Evento, E-mail de Boas-vindas, Reengajamento, Aniversário, Navegação Abandonada, Cross-selling, Lançamento e Teaser, Alerta de Estoque ou Preço, Avaliação de Produto, Fidelização, Nutrição, Prova social, Carta da Fundadora.
- Clique em "Criar rascunho". O editor abre em `/editor/<tipo>/<bloco>` e o e-mail é salvo em "Meus e-mails".

### 4B. Gerar com IA
- Etapa 1 — Banner:
  - foto para o banner (upload, recomendado; JPG, PNG ou WebP até 20 MB);
  - estilo da imagem: Fotografia, 3D/Render, Ilustração, Flat lay ou Abstrato;
  - "Como deve ser o banner?" (**obrigatório**; atalhos Produto em estúdio, Lifestyle natural, Abstrato da marca);
  - onde fica o texto: "Sobre o banner" (editável) ou "Dentro da imagem" (vira arte).
- Etapa 2 — Sobre o que é o e-mail:
  - escolha E-commerce, Conteúdo ou Institucional;
  - descreva a campanha em uma frase;
  - opcionalmente, envie até 4 fotos de produtos;
  - "Ajustes opcionais": tom de voz, público e link dos botões.
- Clique em "Gerar e-mail com IA".
- A IA escreve os textos. **Revise tudo**: não aceite descontos, prazos ou cupons que o usuário não informou.

### 4C. Novo e-mail / Começar do zero
- Estrutura vazia por formato. Use só se o usuário pedir.

## 5. Editor (comum a 4A, 4B e 4C)
- **Topo**: seta voltar, nome do e-mail (clique no lápis, digite e dê Enter; em teste use `TREINAMENTO_...`), barra "N de N blocos", botão "Salvar" (vermelho quando há alteração; "Salvo" quando gravado) e "Finalizar".
- **Coluna "Estrutura do e-mail"**, com os blocos do modelo. Na Vitrine de Ofertas: Estilo do e-mail, Banner principal, Vitrine de produtos e Banner secundário. Clicar na faixa de diferenciais da prévia abre o bloco extra "Diferenciais".
- **Painel do bloco** (centro) e **Prévia** à direita, com alternância desktop/mobile e "Ver HTML" no rodapé.

Campos por bloco, validados:
- **Estilo do e-mail**: layouts Editorial, Essencial, Vibrante, Clássico, Moderno, Compacto, Arejado, Elegante, Impacto, Arredondado…
- **Banner principal**:
  - Exibir banner (toggle), Textos sobre o banner (toggle) e "Baixar PNG";
  - Imagem do banner (1200×900, via "Abrir galeria" ou "Criar um banner" com IA), cores do degradê e do texto;
  - Chamada superior, Título principal, Texto de apoio, Texto do botão, Link do botão.
- **Vitrine de produtos**:
  - Exibir vitrine; Chamada da vitrine (Linha de apoio até 30, Título até 44 caracteres); Quantidade (2, 4, 6 ou 8); Tamanho dos textos;
  - seletor de produto por miniatura; por produto: foto ("Trocar foto" ou "Abrir galeria"), Corte da imagem, Título (até 48), De, Por, Tag, CTA, Link do produto.
- **Banner secundário**: imagem, degradê, posição do texto, Título e Texto do botão.
- **Diferenciais**:
  - cores de ícones, títulos e textos;
  - 3 diferenciais com "Tipo de diferencial": Entrega, Segurança, Suporte… ou **Personalizado**, que libera Título e Texto livres.

### Limitações encontradas [VP]
- **Fotos só por upload de arquivo** (galeria, "Trocar foto"). Não há campo para URL de imagem nos produtos.
- O "Criar banner" com IA tem a aba "URL do produto", mas falha em sites que bloqueiam leitura automática.
- O campo "De" mantém o prefixo "R$ " mesmo vazio, e o HTML sai com um "R$" riscado. Remova depois, no editor da Dinamize (Seção 7).
- O HTML exportado **não traz link de descadastro**. Confirme como a conta Dinamize trata o descadastro antes de usar o modelo num envio real.
- Os modelos vêm com textos e preços fictícios ("Até 50% OFF", "Receba em até 3 dias úteis"). **Troque tudo por fatos do cliente** e nunca deixe promessa inventada.

## 6. Finalizar e exportar
Clique em "Finalizar" para abrir **HTML gerado**, com um checklist automático:
- Imagens portáteis
- Código seguro para e-mail
- Peso do HTML (ex.: 22 KB)
- Estrutura responsiva
- Textos alternativos
- Assunto e preheader
- Links de destino
- Imagens no padrão Dinamize Automation (JPG até 600×1.500 px e 512 KB)
- Fonte aceita

Opções de saída:
1. **Baixar ZIP com HTML e imagens** (recomendado pelo Studio). O arquivo vai para o computador do usuário e o agente **não** acessa.
2. **Copiar código HTML**: hospeda as imagens na conta ("Hospedando imagens…", que leva cerca de 15 s), copia para a área de transferência e mostra o código num campo "campanha-ecommerce.html".
3. **Baixar arquivo .HTML**: HTML leve com URLs de imagem, sem Base64. O arquivo também vai para o computador do usuário.
4. **Salvar nos rascunhos**.

**Caminho do agente: opção 2.** Depois, clique no campo de código, Ctrl+A e Ctrl+C para garantir a cópia. O valor do campo não é legível por read_page. Não use JavaScript.

## 7. Importar na Dinamize como modelo
1. Na aba da Dinamize, abra `https://panel.dinamize.com/#!/mkt/send/models-new/` (Canais > E-mail > Modelos > Novo modelo).
2. Preencha **Nome**, por exemplo `TREINAMENTO_<cliente> <tipo>`.
3. Em **Origem do conteúdo**, escolha "Em branco (com código fonte)".
4. Clique em "Crie o conteúdo deste modelo"; abre o CKEditor.
5. Clique no botão **Código-Fonte**, clique na área, dê Ctrl+A e depois Ctrl+V.
6. Clique em **Código-Fonte** de novo para ver o visual e conferir.
7. Ajustes no visual, se necessários:
   - **Trocar foto por URL**: dê duplo clique na imagem para abrir "Formatar Imagem" e substitua a URL. A largura vira px fixos, então volte **Largura = 100%**, **apague a Altura** e clique em OK. É assim que entram as fotos reais do site quando o Studio não aceita upload.
   - **Remover o "R$" riscado**: clique na linha, tecle End, depois Shift+Home e Delete.
8. Clique em **Concluir** (ícone de check no canto superior esquerdo). Deve aparecer "Conteúdo revisado".
9. Clique em **Salvar modelo**. A confirmação é "Modelo salvo com sucesso" (Yeah!); feche o aviso.

Alternativa, quando o arquivo .html existe no workspace: em Origem, escolha "Upload de arquivo (HTML)", use file_upload, depois Enviar, Edite o conteúdo, Concluir e Salvar modelo.

Salvar o modelo **não envia nada**. Envio ou agendamento seguem a skill `dinamize-email-campanhas` e exigem aprovação explícita.

## 8. Checklist de saída (relate ao usuário)
- [ ] Identidade usada (nome da marca) e se foi criada agora ou já existia
- [ ] Modelo/caminho no Studio (4A, 4B ou 4C) e nome do rascunho em "Meus e-mails"
- [ ] Textos revisados, sem promessa inventada; preços e links conferidos no site
- [ ] Fotos: reais (por URL na Dinamize ou upload) ou de banco do modelo (avise se ficaram)
- [ ] Nome do modelo salvo na Dinamize e a mensagem "Modelo salvo com sucesso"
- [ ] Pendências: descadastro, logo, fotos que dependem de upload do usuário

## 9. Execução de referência (10/12/2026)
- Primeiro acesso feito com a marca "TREINAMENTO Loja Exemplo":
  - cores #8C6A3F / #1A1A1A / #1C1C1C / #F6F3EE / #352818 / #F6F3EE;
  - Georgia, Off-white, topo "Só o logo", rodapé Centralizado;
  - assinatura "Seu próximo look começa com uma boa escolha."
- Rascunho criado a partir de "Vitrine de Ofertas": `TREINAMENTO_Promocional Loja Exemplo Studio`.
  - Textos: 4 produtos reais com preço e link, banner "Coleção Paula Bahia", diferenciais reais (envio rápido, 6x sem juros / 3% Pix, couro legítimo).
- Importado como modelo Dinamize **`TREINAMENTO_Promocional Loja Exemplo Studio v2`**, com as 4 fotos trocadas por URL do CDN do site no editor da Dinamize.
- Banner principal e secundário ficaram com as fotos de banco do modelo, porque não houve upload.

## 10. Criar banner com IA (validado 10/12/2026)
Procedimento completo, limites e checklist em `knowledge/procedimentos/email-perfeito-por-cliente.md`. Resumo: Banner principal > "Criar um banner" (Produto → Texto → Estilo → Cenário → Direção → Gerar banner); Banner secundário > "Criar uma variação". Peça sempre "sem logotipos, sem marcas e sem textos na imagem" e use "Editável no editor".
