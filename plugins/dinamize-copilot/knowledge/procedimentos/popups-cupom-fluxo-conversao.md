# Pop-up com grade de produtos + cadastro + cupom + fluxo de conversão

Validado na prática em 10/12/2026 [VP], conta "conta de teste da Dinamize", lista de teste (61).
Sites de teste usados: outro-site-de-teste.exemplo e **um site de teste do próprio cliente (nunca a loja em produção sem autorização)**, que é o padrão para todos os testes a partir de agora.

## 1. Editor de pop-ups (Canais > Pop-ups)
- Os pop-ups ficam agrupados por domínio. "Novo pop-up" → **Seleção de Site** → `popup-new?site=<id>`.
- **Etapa 1 ESTRUTURA:**
  - Título.
  - Situação: o padrão é **Ativo**; mude para **Inativo** antes de tudo.
  - Campanha.
  - Abrir em dispositivos móveis.
  - Modo de exibição: centralizado / inferior direito / barra superior.
  - "O pop-up deve aparecer quando". O botão "Próximo passo" só funciona com este campo preenchido. Opções: intenção de abandono / alguns segundos na página / percentual de rolagem.
  - Isto é regra: **pergunte ao usuário** antes de escolher (no teste, o usuário escolheu intenção de abandono).
- "Editar conteúdo da popup" abre o editor visual ("Personalização de popup"), que abre a janela Modelos (feche no X).
  - Blocos do editor: 1/2 Colunas, Texto, Botão, Divisor, Imagem, Vídeo, Formulário, Temporizador, **Código customizado**, Roleta, Botão da roleta.
  - Abas laterais: ESTILOS e CAMADAS.
  - Barra do topo: Desktop/Tablet/Mobile, Versões, preview e Concluir.
- **Código customizado:** arraste o bloco → janela "Insira o seu código aqui" (textarea **sem** fechamento automático de tags) → Inserir. Serve para a grade de produtos em HTML (tabela com 3 `<td>`, imagem por URL do CDN do cliente e link para o produto).
- **Formulário:**
  1. Ao arrastar o bloco, abre **Seleção de Lista** (destino dos contatos) e depois "Adicionar novo formulário".
  2. Campos: E-mail é obrigatório; "Mais campos" → "Dados Cliente: Nome".
  3. Decisão de atualização: no teste foi "Atualizar somente dados que estiverem sem conteúdo".
  4. Escreva a mensagem de confirmação.
  5. Deixe desmarcados: Double opt-in, Encaminhamento de dados, **Alertas por e-mail (consome créditos)**, Campos inválidos e Alteração de estágio.
  6. Aplicar.
- Estilos do formulário e do botão: ESTILOS > Configurações tem "Texto do botão" e o alinhamento; Espaçamento; Plano de fundo ("Cor de fundo" + Enter).
- **Etapa 2 CONFIGURAÇÕES:** botão fechar (Sim), lembrar fechamento (Nunca) e URLs de exibição (opcional). Não mexa; clique em Salvar → "Pop-up salvo com sucesso".
- **Conferir:** lista de pop-ups → expanda o domínio → linha com Situação **Inativo**.

## 1A. Salvar um rascunho inativo a partir de modelo com formulário — adicionado em 21/12/2026 [VP]
1. Canais > Pop-ups > "Novo pop up" > escolher o site. Na Estrutura, a **Situação vem "Ativo"**: troque para **Inativo** antes de tudo. O gatilho "O pop-up deve aparecer quando" é obrigatório (com "ficar alguns segundos na página" pede o tempo) e é regra de exibição: pergunte ao usuário.
2. "Editar conteúdo da popup" > escolher um modelo. Texto digitado no editor entra no início do bloco: apague o texto antigo.
3. "Concluir" com um modelo que tem formulário mostra "Erro ao concluir a edição da popup. Verifique as configurações do formulário". Clique em "Configurações de formulário": escolha a **lista de destino** (Seleção de Lista) e crie o formulário (título com prefixo de treinamento, campos, "Decisão para atualização de contato") > "Aplicar". Lista e decisão são regras: pergunte ao usuário.
4. "Concluir" > "Próximo passo" (botão fechar, lembrar fechamento, regras de URL opcionais) > "Salvar" > "Pop-up salvo com sucesso!". Reabra a lista do site e confira a Situação "Inativo".
- Não validado: o elemento **Roleta** do editor (esta rodada usou um modelo comum).

## 2. Levar um pop-up para outro site
- Lista → Ação "Selecione" → **Duplicar** → abre a **Seleção de Site** → a cópia já é criada no site escolhido (`popup-edit?site=<id>&code=<n>`), com o mesmo conteúdo, situação e gatilho. Renomeie a cópia.
- **Atenção:** a cópia **reaproveita o mesmo formulário** do original; não cria outro. Mudar título ou mensagem do formulário na cópia muda também no original, e um fluxo ligado a esse formulário dispara pelos dois pop-ups. Se precisar de formulários separados, remova o bloco Formulário da cópia e insira um novo.

## 3. Cupom
- Não foi encontrado na Dinamize um cadastro ou gerador de cupons. Neste teste, o cupom é **só um código escrito** na mensagem de confirmação do formulário e no e-mail.
- Em testes, use cupom **fictício** e diga isso no texto, por exemplo `TREINA-EXEMPLO10` com "Cupom fictício criado para teste".
- Com cliente real, o código, o percentual, a validade e as regras vêm do cliente; nunca invente.

## 4. Fluxo que entrega o cupom (modelo "Conversão")
1. Fluxos → **Seleção de Lista** (a mesma lista do formulário) → modelo **Conversão** → Selecionar.
2. "Configurar a conversão de contatos": tipo **Formulários** → "Um formulário específico" → escolha o formulário do pop-up (a lista mostra "nome - Pop-up - data") → Considerar todos os contatos → Selecionar.
3. O modelo vai direto para "Novo envio" (envio de automação):
   - Nome, Assunto, Remetente; o e-mail do remetente vem preenchido.
   - Origem **"Em branco (com código fonte)"** → "Crie o conteúdo deste email" abre o CKEditor numa janela.
4. Validações: SPF/CNAME/DKIM, pontuação anti-spam e links. Configurações: e-mail de teste (**não enviar sem autorização**), opt-out, tentativas e renovação de relatórios → Salvar.
5. Volta ao fluxo: Conversão de contatos → Imediatamente → Enviar e-mail.
6. **Pausar automação** → "Ok, estou ciente" (o botão vira "Ativar automação") → **Salvar automação** → "Automação salva com sucesso".
7. O fluxo é criado com o nome do modelo ("Conversão"). Para renomear: lista → Ação → **Editar** → clique no nome no topo da caixa do fluxo ("Automação sem nome") → digite o nome `TREINAMENTO_...` → Salvar automação. O fluxo continua **Pausado**.

## 5. Colar HTML no código-fonte do CKEditor (e-mail)
- O código-fonte do e-mail **fecha tags sozinho** enquanto se digita (CodeMirror), e o HTML fica duplicado e quebrado.
- Atalhos sem efeito: abrir página `data:` (bloqueado), caixa do Google (limite de 2048 caracteres) e página de contato do site do cliente (não tem textarea).
- **Solução validada:**
  1. Abra uma aba à parte com **Novo pop-up** → editor → bloco **Código customizado**.
  2. Digite o HTML ali (não fecha tags), Ctrl+A, Ctrl+C.
  3. Feche a aba **sem salvar**.
  4. No código-fonte do e-mail: Ctrl+A, Ctrl+V.
- A área de transferência é a do computador do usuário; avise antes de usar.
- Prefira entidades HTML para acentos (`&oacute;`, `&ccedil;`).

## 6. Recursos criados neste teste (todos inativos/pausados)
| Tipo | Nome | Estado |
|---|---|---|
| Pop-up (outro-site-de-teste.exemplo) | TREINAMENTO_Loja Exemplo Grade 3 produtos + cadastro 10% | Inativo |
| Pop-up (site-de-teste.exemplo) | TREINAMENTO_Loja Exemplo Grade 3 produtos + cupom 10% - teste | Inativo |
| Formulário (compartilhado pelos dois pop-ups) | TREINAMENTO_Loja Exemplo Cupom 10% - teste | — |
| Fluxo (lista de teste) | TREINAMENTO_Loja Exemplo Cupom 10% pop-up teste | Pausado |
| E-mail de automação | TREINAMENTO_Loja Exemplo Cupom 10% boas-vindas pop-up | Sem envio |
| Cupom fictício | TREINA-EXEMPLO10 | Só texto |

Nada enviado, nada ativado, nada apagado.
