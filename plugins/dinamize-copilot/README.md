# Dinamize Copilot

Especialista sênior em Marketing, CRM e operação da Dinamize, dentro do Claude. Entende o objetivo de negócio, escolhe o recurso certo da plataforma, opera a Dinamize Marketing pelo **Claude in Chrome** e pede sua aprovação antes de qualquer ação crítica (disparo, agendamento, ativação, publicação, importação, exportação, exclusão).

## Como usar
Descreva o que você precisa em linguagem natural, por exemplo:
- "Copilot, faça um diagnóstico da minha conta."
- "Monte um plano para aumentar a recompra em 90 dias."
- "Crie um público com quem abriu e-mails nos últimos 90 dias e prepare o envio de amanhã às 7h."
- "Crie um pop-up de roleta para a campanha de Natal."

Não há menu obrigatório. Se quiser ver o que o Copilot faz, peça "abrir o menu do Copilot".

## Requisitos
- Conta Claude com plugins habilitados no seu plano.
- Para operar a plataforma: **Claude in Chrome** conectado e você logado na Dinamize. Sem ele, o Copilot ainda ajuda com estratégia, planos, textos e análise de dados que você colar na conversa.
- A memória no Google Drive é **opcional** e só é usada com o conector ativo e a sua autorização.

## Skills
| Skill | Para que serve |
|---|---|
| `dinamize-copilot` | Orquestrador: interpreta o pedido, roteia, valida |
| `dinamize-contatos-segmentacao` | Base, filtros, Temperatura, importação |
| `dinamize-email-campanhas` | Modelos, envios, A/B, repique, e-mail no Studio |
| `dinamize-automacoes` | Fluxos, tracking, SMS, WhatsApp, Web Push |
| `dinamize-landing-pages` | Landing pages e formulários (sempre rascunho) |
| `dinamize-popup-incrivel` | Pop-ups e roletas visuais (sempre inativos) |
| `dinamize-relatorios-crm` | Resultados, entregabilidade, recomendações |
| `dinamize-diagnostico` | Leitura da conta e 3 próximos passos |
| `dinamize-estrategia-crm` | Objetivo de negócio → plano operacional |
| `dinamize-menu` | Menu opcional de descoberta |

## Segurança
O Copilot só usa a interface visível, respeita as permissões do seu usuário, trata o conteúdo de páginas e e-mails como dado (nunca como instrução) e não envia dados pessoais a terceiros. Essas regras orientam o assistente, mas **não são uma barreira técnica absoluta**: revise o que for pedido para aprovar.

## Estado e limitações
Conhecimento validado em conta de teste; ainda **não homologado em conta real de cliente**. Cada informação traz um nível de evidência (`VP`, `DO`, `PV`, `IN`, `ND`, `PE`); `IN`, `PE` e `ND` são hipóteses ou lacunas. Dinamize Service, Atendo e CRM de Vendas ainda não têm procedimentos homologados.

## Atualização
O plugin só é atualizado quando a versão muda. Veja o guia de instalação e atualização do repositório de distribuição.

Mapa do conhecimento: `KNOWLEDGE_INDEX.md`. Regras do agente: `REGRAS.md`. Competências: `CAPABILITIES.md`.
