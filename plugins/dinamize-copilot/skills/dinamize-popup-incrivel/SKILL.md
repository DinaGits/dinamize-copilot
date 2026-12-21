---
name: "dinamize-popup-incrivel"
description: "Cria no editor de pop-ups da Dinamize um pop-up visual no padrão incrível (roleta ou outro formato), a partir de até 6 perguntas e pesquisa do site do cliente; salva sempre como inativo."
---

# Dinamize Pop-up Incrível

Cria o pop-up **visual** de um cliente direto no editor de pop-ups da Dinamize Marketing, com qualidade de campanha de primeira linha, e o deixa salvo como **inativo**.

Use esta skill para montar e redesenhar pop-ups promocionais, principalmente roletas.

**Objetivo:** entregar um pop-up visual de alta qualidade, salvo como inativo, sem tocar em nenhuma regra de exibição.
**Pré-requisitos:** siga o orquestrador `dinamize-copilot` (leia `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md` e `02-seguranca.md`); Claude in Chrome conectado e sessão Dinamize logada; site do cliente acessível para pesquisa.
**Critério de conclusão:** pop-up novo reaberto na lista, com status **Inativo** conferido e resumo de entrega (ver "Entrega").

## Escopo e travas (inegociáveis)

1. **Só a parte visual.** Layout, cores, tipografia, imagens, textos, botões, campos do formulário, elementos da roleta (setores, textos dos prêmios, visual) e mensagens de sucesso/resultado.
2. **NÃO alterar nenhuma configuração de regras**: gatilhos, segmentação de público, páginas de exibição, frequência, dispositivos, agendamento, integrações, listas/automações de destino, UTMs, probabilidades/limites de prêmios e quaisquer outras regras. Se o editor abrir essas abas, não editar nada nelas. Deixar o que estiver como padrão.
3. **Salvar sempre como INATIVO.** Nunca ativar, publicar ou colocar no ar. Antes de salvar, confirmar que o status está inativo; depois de salvar, reabrir a lista e conferir que continua inativo.
4. **Nunca editar pop-ups existentes** (principalmente ativos). Sempre criar um pop-up novo, com nome claro (ex.: `[Cliente] Roleta - rascunho 03/12`). Se o pedido for redesenhar um existente, duplicar e trabalhar na cópia inativa, só se o usuário pedir explicitamente.
5. Se algo exigir mexer em regra para funcionar (ex.: o pop-up só salva com um gatilho preenchido), parar e perguntar ao usuário em vez de decidir.

## Navegador

Usar o **Claude in Chrome** (sessão da Dinamize já logada), conforme a skill `dinamize-copilot`. Se ele não estiver disponível, avise o usuário e peça para habilitar o Claude in Chrome (não use outro navegador). [ATUALIZADO em 11/12/2026, alinhado à regra das demais skills] Antes do primeiro passo, carregar a skill do navegador escolhido. Em caso de erro repetido (2-3 tentativas) ou tela inesperada, parar e perguntar.

## Memória operacional (opcional)

Se o usuário autorizou a memória operacional e o conector do Google Drive está ativo, consulte antes de construir (`${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/00-memoria-operacional.md`, pasta `AGENTE_DINAMIZE`) um playbook validado do editor de pop-ups (caminho até **Canais > Pop-ups**, passos do editor, onde confirmar o status inativo) antes de explorar a interface do zero. Sem memória, siga as instruções desta skill e de `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/popups-cupom-fluxo-conversao.md` e entregue o resumo na conversa.

## Fluxo

### 1. Perguntas de contexto (no máximo 6)

Fazer as perguntas **de uma vez só**, usando AskUserQuestion (até 4 por vez) ou texto curto, com opções sugeridas quando possível. Pular as que já foram respondidas no pedido. Nunca passar de 6. Se o usuário já deu o site, não perguntar o que dá para descobrir nele.

Perguntas-base (adaptar):

1. **Cliente e site**: nome do cliente e URL do site (e-commerce ou institucional).
2. **Objetivo da ação**: captar lead, converter primeira compra, recuperar carrinho, campanha sazonal (qual data/evento)?
3. **Oferta/mecânica**: quais prêmios ou benefícios (ex.: 5%, 10%, frete grátis, brinde), existe cupom, regra de uso ou validade que deva aparecer no texto?
4. **Formato**: roleta (padrão), ou outro (caixa de sorte, raspadinha, banner, formulário simples)? Dados a coletar (e-mail, WhatsApp, nome, aceite de termos)?
5. **Público/produto em foco**: coleção, categoria ou produto a destacar? Algum público específico (mulheres, B2B, etc.)?
6. **Restrições**: o que não pode aparecer (cores, palavras, concorrentes), referências que o usuário gosta, tom específico desejado.

Se o usuário disser "decida você", seguir com as melhores escolhas e listar as premissas no resumo final.

### 2. Pesquisa no site do cliente

Abrir o site (WebFetch/WebSearch; se bloqueado, navegador) e levantar:

- **Produtos**: 3 a 6 itens/categorias mais relevantes, nomes, faixa de preço, diferenciais, imagens oficiais utilizáveis (URL de imagem do próprio site/CDN do cliente).
- **Identidade visual**: logo (URL), paleta real (extrair hex do site: cor primária, secundária, fundo, texto, destaque do botão), fontes usadas, estilo de botões (raio, sombra), estilo de fotografia.
- **Layout**: densidade (minimalista x cheio), uso de espaço em branco, grid, tipo de ilustração/ícone, ar da marca (premium, popular, jovem, técnica).
- **Tom de voz**: como falam (formal/informal, tratamento você/tu, emojis, bordões, CTAs típicos), lendo home, banners, rodapé e e-mails/redes se achar.
- **Contexto comercial**: promoções em andamento, datas sazonais, políticas (frete, parcelamento) para que o pop-up seja coerente com o site.

Se faltar dado essencial (ex.: não achou o logo), perguntar ou pedir o arquivo, sem inventar.

### 3. Ideação criativa

Antes de montar, definir o **conceito** em poucas linhas:

- Ideia central e headline principal (curta, com benefício claro e gancho).
- Textos dos prêmios/setores da roleta (se roleta): alinhados à oferta, nomes que gerem desejo, nunca prometer algo que o usuário não confirmou.
- Microcopy: subtítulo, CTA do botão (verbo + benefício), texto do campo, aviso de termos, mensagem de prêmio ganho, mensagem de erro/já participou.
- Detalhes de diferenciação: ligação com um produto/categoria do cliente, urgência honesta (sem prazo falso), elemento temático da data.

Apresentar o conceito ao usuário em um resumo curto **antes de construir** só se houver dúvida real ou ele pediu aprovação; caso contrário, seguir direto.

### 4. Construção no editor

1. Abrir a Dinamize no navegador e navegar até **Canais > Pop-ups** [VP, `knowledge/procedimentos/popups-cupom-fluxo-conversao.md`] (antes registrado como "Captação > Pop-ups") e iniciar **novo pop-up**. Explorar a interface com leitura de página antes de clicar: o editor pode mudar, então não assumir posições fixas.
2. Escolher o tipo/modelo mais próximo do formato definido (roleta, etc.) e dar o nome claro.
3. Montar apenas o visual, aplicando o **padrão incrível**:
   - **Fidelidade à marca**: paleta, fontes, logo e estilo de botão do cliente; contraste de texto AA (legível sobre o fundo, inclusive no mobile).
   - **Hierarquia clara**: headline forte, no máximo uma mensagem de apoio, um único CTA dominante; formulário enxuto (só os campos combinados).
   - **Roleta**: setores com cores alternadas da paleta, textos curtos e legíveis, ponteiro e botão de girar bem destacados, visual consistente com a marca.
   - **Imagens**: usar as do próprio cliente quando possível, nítidas, leves, com enquadramento limpo; evitar imagem pesada ou cortada.
   - **Responsivo**: conferir as visões desktop e mobile do editor; nada cortado, botão fechar visível, toque confortável.
   - **Texto**: tom de voz do cliente, português correto, sem emojis a menos que a marca use, sem promessa não confirmada.
   - **Acabamento**: espaçamentos consistentes, alinhamento, cantos e sombras no mesmo estilo, estado de sucesso (prêmio) tão bem cuidado quanto a tela inicial.
4. Se o editor tiver visualização/preview, usar para checar desktop e mobile e todos os estados visuais (inicial, resultado, erro) e corrigir o que estiver feio.
5. **Não abrir ou alterar abas de regras/configurações**. Se o editor exigir passar por elas para salvar, seguir sem editar e perguntar se bloquear. **Exceções [VP]: a Situação vem como "Ativo" por padrão — mude para "Inativo" antes de salvar; e o gatilho é obrigatório — pergunte ao usuário qual usar.**

### 5. Salvar como inativo e conferir

1. Salvar o pop-up garantindo status **inativo/desativado**.
2. Voltar à lista de pop-ups e confirmar: nome certo, status inativo, nenhum outro pop-up alterado.
3. Se algo não ficou inativo ou foi salvo errado, corrigir imediatamente e avisar o usuário.

### 6. Entrega

Responder de forma curta, em português:

- Nome do pop-up criado e confirmação de que está **inativo**.
- Conceito aplicado em 2-3 linhas (paleta, tom, ideia criativa).
- Premissas assumidas e o que ficou pendente (ex.: textos de regulamento, regras de exibição, que o usuário precisa configurar).
- Lembrete de que as regras (gatilho, público, páginas, integrações) **não foram tocadas** e precisam ser configuradas por ele antes de ativar.
- Se possível, uma captura de tela do preview.
- Observações novas sobre o editor (caminho, limitação, recurso), sem dados pessoais. Se a memória operacional estiver ativa, diga onde registrou.

## Boas práticas

- Não inventar dados do cliente (preços, cupons, prazos, políticas): usar só o que veio do usuário ou do site.
- Não publicar nem testar em produção no site do cliente.
- Registrar dificuldades do editor (limitações visuais, recursos úteis) no resumo final (e na memória operacional, se ativa), para ajustar esta skill depois.


## Aprendizados validados
- **Testes:** use sempre **um site de teste do próprio cliente (nunca a loja em produção sem autorização)** e cupons fictícios (ex.: `TREINA-EXEMPLO10`), avisando no texto que são fictícios.
- O gatilho ("O pop-up deve aparecer quando") é obrigatório para avançar: pergunte ao usuário e registre a escolha.
- Grade de produtos: use o bloco Código customizado com HTML em tabela (imagens por URL do CDN do cliente).
- Duplicar → Seleção de Site leva o pop-up para outro domínio, mas reaproveita o mesmo formulário.
- Para entregar o cupom por e-mail: fluxo modelo **Conversão** com o formulário do pop-up, salvo **Pausado**.
- Leitura obrigatória antes de operar o editor: `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/popups-cupom-fluxo-conversao.md` (caminho de menu, Situação, gatilho, grade de produtos, cupom fictício). O bloco Roleta ainda não tem procedimento validado (PE).

## Tratamento de erros e limitações
Erro repetido (2-3 tentativas) ou tela inesperada: pare e pergunte; consulte `${CLAUDE_PLUGIN_ROOT}/knowledge/troubleshooting/erros-e-limitacoes.md` antes de repetir. O bloco Roleta ainda não tem procedimento validado (PE): descreva o que observar e o que não foi possível confirmar. Conhecimento validado em conta de teste; não homologado em conta real de cliente.
