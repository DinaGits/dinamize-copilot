# Navegação — mapa de menus e URLs (painel Dinamize Marketing)

Base: `https://panel.dinamize.com/` (SPA com hash `#!`). Observado em 10/12/2026 [VP]. `61` = id da lista de teste; troque pelo id da lista do cliente.

| Área | URL | Observações |
|---|---|---|
| Dashboard | `#!/mkt/dash` | Funil de vendas zerado quando não há captura de compras |
| Segmentações da lista | `#!/mkt/contact/segmentation/<lista>` | Nova: `segmentation-new/<lista>` |
| Matriz RFM | `#!/mkt/contact/segmentation-rfm/<lista>` | Pede lista em modal "Seleção de Lista" |
| Conversões | `#!/mkt/contact/integrationsList/<lista>` | Filtro por status, "Exportar contatos" (exige aprovação), "Formulário de integração" |
| Score | `#!/mkt/contact/score/<lista>` | Configurações de pontuação; botão "Nova configuração" |
| Envios por canal | `#!/mkt/send/?t=email` · `sms` · `whatsapp` · `push` | WhatsApp: Envio pontual, Gerenciar modelos, Ícone no site |
| Fluxos | `#!/mkt/send/workflow/<lista>` · novo: `workflow/new/<lista>` | Modelos e "Crie do zero" |
| Campanhas | `#!/mkt/send/campaign` | Agrupador de envios |
| Webhooks | `#!/mkt/webhooks` | Por lista (acordeão com "+") |
| Relatório de consumo | `#!/mkt/report/extract` | Filtros: canal, período, campanha, equipe, usuário, lista |
| Relatório consolidado | `#!/mkt/report/consolidated` | Pontuais, incrementais (automação), personalizado, comparativo mensal, descadastros |
| Calendário inteligente (IA) | `#!/mkt/ia/calendario-inteligente` | Ver erros conhecidos |
| Assistente de fluxo (IA) | `#!/mkt/ia/assistente-fluxo` | Ver erros conhecidos |
| Configurações | `#!/mkt/config` | Quebrada na conta de teste (erro → página em branco) |

## Padrões de interface [VP]
- Menu lateral "Conversões"/"Score"/"Matriz RFM" reabre o modal de seleção de lista: localizar a lista por nome e clicar "Selecionar lista".
- "Integrações" no menu abre página pública externa (dinamize.com.br/plataformas-integradas) em nova aba.
- Menu Ajuda: Central de ajuda (help.dinamize.com), Tutoriais, Chamados.
- Help oficial renderiza só no navegador; leitura por WebFetch devolve apenas a casca da página. A busca `help.dinamize.com/search?term=` redireciona para a home.

## Módulo E-mail (rota `emkt`) — adicionado em 21/12/2026 [VP]
- Ao escolher a conta, o painel pode abrir o módulo **E-mail** em `#!/emkt` (menu: Dashboard, Contatos, Envios, Relatórios, Configurações, Ajuda). Contatos fica em `#!/emkt/contact` com atalhos Busca de contatos, Importar contatos, Novo envio e Segmentações. As rotas `#!/mkt/...` desta página são do módulo **Marketing**; confirme o módulo ativo no seletor do topo do menu lateral antes de navegar.
- No módulo Marketing, o menu Canais tem E-mail, SMS, WhatsApp, Web Push, Landing pages, Pop-ups, Formulários, Webhooks, Campanhas e Integrações; Contatos tem Listas, Importar, Segmentações, Matriz RFM, Conversões e Configurar score.
