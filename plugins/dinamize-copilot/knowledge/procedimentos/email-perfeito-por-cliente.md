# E-mail perfeito para qualquer cliente — procedimento e checklist

Validado de ponta a ponta em 10/12/2026 (Loja Exemplo, modelo `TREINAMENTO_Loja Exemplo Destaque Sandalias v2`). Complementa `knowledge/produto/dinamize-studio.md`.

## 1. Antes de abrir o Studio — reúna dados reais
- Site do cliente: categoria em destaque, 2–4 produtos com **nome, preço atual, link e URL da foto** (CDN da loja). Confira cada link abrindo-o.
- Benefícios reais do site (frete, parcelamento, desconto Pix, troca). **Nada de promessa inventada**: se o modelo do Studio trouxer texto padrão ("acima de R$ 299", "30 dias"), troque por "Personalizado".
- Identidade: use a identidade já configurada no Studio; não sobrescreva a de outro cliente sem autorização (uma identidade por conta).

## 2. No Studio — gere TODAS as imagens dos banners com IA [VP]
Banner principal > **Criar um banner** (5 passos):
1. **Produto:** "Enviar imagem" (melhor, usa foto real), "URL do produto" (muitos sites bloqueiam: "Esse site bloqueia leitura automática") ou **"Só descrição"**.
2. **Texto:** "Usar os textos já preenchidos no e-mail" + **"Editável no editor"** (texto fica em HTML, não queimado na arte).
3. **Estilo:** Fotografia (e-commerce de moda/calçado) · Enquadramento Automático ou Close-up.
4. **Cenário/Iluminação:** ex. Superfície natural + Fim de tarde (tons quentes); Estúdio + Estúdio suave (produto técnico).
5. **Direção:** descreva produto, materiais, cores, superfície, luz, "espaço livre à esquerda para texto" e **"sem logotipos, sem marcas e sem textos na imagem"**. Gerar banner (~20–30 s, aplica sozinho).

Banner secundário > **Criar uma variação** (mantém a linguagem do principal) → mesmos passos; varie o enquadramento (ex. Close-up de detalhe).
Contador "Imagens por IA" no rodapé do Studio mostra o uso.

Limites conhecidos:
- Vitrine de produtos: "Trocar foto"/"Abrir galeria" aceitam só upload, não URL → troque as fotos por URL depois, no editor da Dinamize.
- Banner secundário **não tem campo de link** no Studio; o botão sai com link padrão (já veio `loja-exemplo.com.br/selecao`, 404) → corrija na Dinamize.
- Produto sem preço "De" gera uma linha "R$" vazia riscada → remova na Dinamize.

## 3. Exportar e importar [VP]
1. Finalizar → **Salvar nos rascunhos** (sem marcar "Salvar também como template").
2. Finalizar → **Copiar código HTML** (hospeda imagens, ~15–20 s) → "Copiar código".
3. **Cole imediatamente** (a área de transferência é compartilhada com o computador do usuário e pode ser sobrescrita). Se colar texto estranho: apague sem salvar e copie de novo.
4. Dinamize: Canais > E-mail > Modelos > Novo modelo → nome `TREINAMENTO_…` (ou o padrão do cliente) → Origem **"Em branco (com código fonte)"** → "Crie o conteúdo deste modelo" → **Código-Fonte** → Ctrl+A, Ctrl+V → Código-Fonte de novo (volta ao visual) → Maximizar.

## 4. Acabamento no CKEditor [VP]
- Foto do produto: duplo clique → Formatar Imagem → URL da foto real → **Largura 100%**, **Altura vazia** (o editor repreenche 1024 ao carregar; redigite 100%) → OK.
- Link: duplo clique no botão → Editar Link → URL correta (protocolo https://) → OK.
- Linha "R$" vazia: clique nela → End → Shift+Home → Delete.
- Texto dentro de título com link: clique simples + End + Backspace (duplo clique abre Editar Link).
- Concluir → "Conteúdo revisado" → **Salvar modelo** → "Modelo salvo com sucesso".

## 5. Checklist final (marque tudo antes de usar em envio)
- [ ] Banners gerados por IA, sem logo/texto falso na arte, coerentes com a categoria
- [ ] Fotos de produto reais e batendo com o título (cor/modelo)
- [ ] Preços e nomes iguais ao site no dia; sem "R$" vazio
- [ ] Todos os links abrem (no envio, a etapa Validações > "Links da sua peça" confirma)
- [ ] Benefícios reais, sem promessa inventada
- [ ] Assunto e pré-cabeçalho alinhados ao banner principal
- [ ] Remetente/domínio com SPF, CNAME, DKIM validados
- [ ] Descadastro padrão da plataforma (Interações > "Com motivos")
- [ ] Modelo antigo preservado; novo com sufixo de versão (v2, v3…)
- [ ] Envio/agendamento só com confirmação explícita
