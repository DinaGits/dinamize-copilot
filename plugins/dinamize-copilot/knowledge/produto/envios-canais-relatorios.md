# Envios, campanhas, canais, relatórios, IA e webhooks

## Envio pontual de e-mail
- Executado em 10/12/2026: envio segmentado para filtro de contatos quentes aptos, 3/3 entregues [VP]. Caminho que funcionou: ação "Agendar" → "Enviar agora" → rolar → "Enviar e-mail". [SUBSTITUÍDO em 11/12/2026: "Enviar agora" só com pedido explícito do usuário para envio imediato. Padrão: "Agendar" com data/hora aprovadas; se "Enviar e-mail" travar, recarregar e conferir a listagem de envios antes de repetir.]
- Teste A/B até 6 versões; público por marcador, importação, filtro ou todos; "Segmentar por temperatura" [DO 4000174313].
- Filtro de exclusão no envio ("Excluir do público acima contatos que atendam uma segmentação") para e-mail, WhatsApp e SMS [DO blog novidades ago/24].

## Campanhas [VP]
Agrupador de envios para relatório. Criar uma por iniciativa (ex.: Black Friday) antes dos envios.

## Outros canais [VP]
- SMS: lista de envios/rascunhos.
- WhatsApp: Envio pontual, Gerenciar modelos, Ícone no site (exige modelo aprovado — PE).
- Web Push: lista com rascunhos; não homologado (PE).

## Relatórios [VP]
- Consumo: por canal, período, campanha, equipe, usuário, lista; "Agrupar por listas".
- Consolidado: envios pontuais, incrementais (automação), personalizado, comparativo mensal, descadastros.
- Sites: pede propriedade Google Analytics.

## IA [VP]
- Calendário inteligente: domínio (sites validados), disparos/semana 1–7, mês, observações (500 caracteres).
- Assistente de fluxo: domínio + objetivos (Boas-vindas, Carrinho abandonado, Produto de interesse, Aniversário, Navegação, Recompra + pós-venda, Reengajamento, Cross sell, Dica de utilização, Outra).
- Ambos rodaram 40–90 s sem resultado na conta de teste (ver erros conhecidos).

## Webhooks [VP + DO]
Configurados por lista. Tarefa "Enviar webhook" em fluxos. Help documenta webhook de entrada e API (apenas conceito neste plugin; não chamar).

## Integrações [DO]
Lojas (ex.: Bagy, Irroba) usam Navegação no site com domínio validado; abandono via GTM (manual 02.16); evento por função JavaScript (artigo 4000158258).

## Testes de 10/12/2026 (sessão 2) [VP]
- **Modelos de e-mail:** Canais > E-mail > Modelos > Selecionar > "Novo modelo". Origens do conteúdo: Editor de e-mail, Em branco (código fonte), A partir de um modelo, Upload de arquivo (HTML), Upload de arquivo (ZIP), Copiar o conteúdo da URL. Fluxo HTML: Procurar arquivo → Enviar (100%) → "Edite o conteúdo do modelo" (abre editor rico; botão Concluir no topo esquerdo) → Salvar modelo → "Modelo salvo com sucesso". Modelo criado: `TREINAMENTO_Boas-vindas HTML` (arquivo-fonte em `knowledge/exemplos/email-boas-vindas.html`).
- **Envio pontual — etapas:** 1 Tipo de e-mail · 2 Edição da mensagem · 3 Validações (SPF, CNAME, DKIM + pontuação anti-spam) · 4 Interações (opt-out sem confirmação/com confirmação/com motivos; redes sociais) · 5 Agendamento (Não enviar agora / Enviar agora / Agendar envio; envio teste; limitar nº de contatos; velocidade; tentativas de entrega padrão 36 h; recorrência).
- O conteúdo "A partir de um modelo" só libera "Próximo passo" depois de abrir o editor e clicar Concluir.
- **Público:** Todos, marcador, temperatura, filtro, importação, **matriz RFM**.
- **Filtro de exclusão:** checkbox "Excluir do público acima contatos que atendam uma segmentação" → Excluir por marcador / temperatura / filtro / importação / matriz RFM.
- **Teste A/B:** no tipo de envio aparece "Teste A/B (Lista não possui contatos suficientes)" desabilitado na lista de 5 contatos.
- Agendamento: campo com máscara dd/mm/aaaa hh:mm; digitar não preencheu, usar o calendário (dia + horário em passos de 5 min).
- **WhatsApp:** "Gerenciar modelos" abre modal Templates (Novo modelo, filtro, status). Conta de teste sem nenhum modelo → envio de WhatsApp bloqueado (ND). Criar modelo envia para aprovação externa: só com autorização.

## Sessão 3 — E-mail do Dinamize Studio (E-mail Factory) importado como modelo (10/12/2026) [VP]
- No Factory: Gerar e-mails > marca > "Nenhum" > selecionar o modelo (ex.: Oferta promocional) > "Gerar 1 prévia(s) para aprovação" > "Aprovar" > "Editor avançado" > "Exportar" > em "Copiar HTML" clicar no nome do e-mail (toast "HTML ... copiado").
- Download (ZIP/HTML individuais) cai na máquina do usuário; para levar à Dinamize pelo navegador, use o caminho da área de transferência.
- Na Dinamize: Modelos > Novo modelo > Nome > Origem "Em branco (com código fonte)" > "Crie o conteúdo deste modelo" > botão "Código-fonte" > Ctrl+A, Ctrl+V > voltar ao visual para conferir > "Concluir" > "Salvar modelo" → "Modelo salvo com sucesso".
- Alternativa já validada: Origem "Upload de arquivo (HTML)" quando o arquivo existe localmente.
- Prévia do Factory mostra "imagem remota (sem miniatura)", mas o HTML exportado traz as URLs reais (renderizou no editor da Dinamize).
- Modelo criado: TREINAMENTO_Promocional Loja Exemplo Studio (marca "TREINAMENTO Loja Exemplo" no Factory, 4 produtos reais do site).

## Correção (10/12/2026) [VP]
- O HTML do protótipo "E-mail Factory" trazia o link de descadastro como `#pendente-descadastro` (marcador, não um link funcional). O sistema oficial para gerar HTML passa a ser o Dinamize Studio (studio.dinamize.com.br) — ver `knowledge/produto/dinamize-studio.md`.
