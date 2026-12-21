# 13 — Fontes, rastreabilidade e cobertura

Data de revisão documental: 02/12/2026. Versão 0.1.0. Este pacote combina fontes públicas efetivamente recuperadas, requisitos definidos pelo responsável do projeto e práticas propostas de operação/QA. Não houve acesso à conta autenticada para comprovar cliques. Vários artigos retornam apenas o shell da Central ao abrir diretamente; nos casos abaixo, o conteúdo utilizado veio de resultados indexados com trechos recuperáveis. Não afirmar leitura integral de todo o Help.

## 1. Níveis de evidência
- **D — documentado:** afirmação sustentada pelo conteúdo recuperado de fonte oficial.
- **U — requisito do usuário:** regra definida para o projeto, não uma afirmação de suporte técnico.
- **P — proposta:** procedimento, regra de segurança, teste ou recomendação criada para o agente.
- **V — verificação pendente:** caminho, recurso ou semântica que exige interface atual ou confirmação de Produto.
- **H — homologado:** confirmado em execução real controlada com evidência. Nenhum procedimento está nesse nível nesta versão.

## 2. Catálogo de fontes oficiais (Dinamize)
| ID | Material | URL | Evidência disponível |
|---|---|---|---|
| D01 | Central de Ajuda | https://help.dinamize.com/ | Índice e categorias recuperados; abertura direta incompleta |
| D02 | Como realizar um envio de email marketing | https://help.dinamize.com/article/4000174313-como-realizar-um-envio-de-email-marketing | Conteúdo indexado detalhado sobre 5 etapas, público, conteúdo, validações, programação |
| D03 | Criando campos personalizados | https://help.dinamize.com/article/4000172991-criando-campos-personalizados | Trechos sobre tipos, criação e uso em segmentações |
| D04 | Ranking da lista de contatos | https://help.dinamize.com/article/4000104580-ranking-da-lista-de-contatos | Sinais de pontuação e qualidade; fórmula não obtida |
| D05 | Como criar uma segmentação de contatos | https://help.dinamize.com/article/4000174734-como-criar-uma-segmentacao-de-contatos | Corpo não recuperado; não sustenta nomes exatos de botões |
| D06 | Como criar um modelo de envio no Dinamize Mail | https://help.dinamize.com/article/4000116433-como-criar-um-modelo-de-envio-no-dinamize-mail | Criação e reutilização de modelos; atenção à versão Mail |
| D07 | Como automatizar o envio do email de recompra | https://help.dinamize.com/article/4000119892-automatize-o-envio-de-recompra | Campo de data, navegação, atualização e verificação diária |
| D08 | Texto de pré-header | https://help.dinamize.com/article/4000092218-como-incluir-o-texto-de-pre-header-em-seus-envios-de-email | Trechos sobre função e editores |
| D09 | Requisitos para envio de anexos | https://help.dinamize.com/article/4000159170-como-enviar-um-email-com-anexo-pela-plataforma | Requisitos e custos específicos; conferir vigência e plano |
| D10 | Como criar um fluxo de automação | https://help.dinamize.com/article/4000110766-como-criar-um-fluxo-de-automacao | Corpo não recuperado; não confirma repique |
| D11 | Criando envio SMS - Dinamize Mail | https://help.dinamize.com/article/4000091350-como-criar-um-envio-de-sms-no-dinamize-mail | Etapas de público, mensagem e programação |
| D12 | Configurar WhatsApp Business | https://help.dinamize.com/article/4000192504-como-configurar-o-whatsapp-business-na-dinamize | Integração Meta, webhook e configuração; não registrar credenciais |
| D13 | Disparo pontual WhatsApp | https://help.dinamize.com/article/4000192607-como-criar-um-disparo-pontual-para-whatsapp-utilizando-a-dinamize | Trechos sobre público, telefone e templates |
| D14 | Documentação principal da API | https://panel.dinamize.com/apidoc/#api-2UserGroup | Apenas Loading...; não mapeada integralmente |
| D15 | Principais dúvidas de API | https://help.dinamize.com/article/4000141502-solucoes-de-api | Índice de autenticação, importação, filtro, envio, histórico e mensagens |
| D16 | Aplicativo de integração | https://help.dinamize.com/article/4000154438-como-criar-um-aplicativo-de-integracao-com-a-dinamize | Cadastro unitário/lote e marcador reservado |
| D17 | Script de captação de formulários | https://help.dinamize.com/article/4000112933-como-incluir-o-script-de-captacao-de-formularios-no-site | Instalação, compatibilidade e mapeamento |
| D18 | Formulário de integração com site (Mail) | https://help.dinamize.com/article/4000088111-formulario-de-integracao-com-site-dinamize-mail | Campos, atualização, redirecionamento e opções de configuração |
| D19 | Pop-up em landing page | https://help.dinamize.com/article/4000172233-como-adicionar-nosso-pop-up-em-uma-landing-page | Cenário com integração de domínio e GTM |
| D20 | CNAME para landing pages | https://help.dinamize.com/article/4000083741-cname-para-landing-pages | Prefixo/domínio e configuração |
| D21 | GTM na landing page | https://help.dinamize.com/article/4000132042-google-tag-manager-na-landing-page | Inserção de container existente |
| D22 | Pop-up com código de desconto | https://help.dinamize.com/article/4000205220-como-criar-um-pop-up-com-codigo-de-desconto | Exemplo de personalização; não executar código externo |
| D23 | Integração e abandono | https://help.dinamize.com/article/4000187576 | Trechos sobre requisitos de site e abandono |
| D24 | Importação, filtro e envio com anexo via API | https://help.dinamize.com/article/4000141114-como-importar-uma-lista-de-contatos-criar-uma-segmentacao-desses-contatos-por-importacao-?s=1 | Identificadores e dependências conceituais |
| D25 | Webhook AppMax | https://help.dinamize.com/article/4000214060-como-integrar-a-appmax-via-webhook-de-entrada | Criação e relacionamento de evento |
| D26 | Webhook Eduzz | https://help.dinamize.com/article/4000191664-como-integrar-o-eduzz-via-webhook-de-entrada | Evento e identificação por e-mail no exemplo |
| D27 | Webhook WooCommerce | https://help.dinamize.com/article/4000178310-como-integrar-o-woocommerce-via-webhook-de-entrada | Evento, mapeamento e marcador |
| D28 | Webhook Kiwify | https://help.dinamize.com/article/4000213694-como-integrar-a-kiwify-via-webhook-de-entrada | Configuração de URL/evento |
| D29 | Criar usuário | https://help.dinamize.com/article/4000085418-como-criar-novo-usuario | Permissões e expiração, trechos indexados |

Materiais adicionais referenciados no Help: manual Drag and Drop https://www.dinamize.com.br/doc/pt_br/02.04.pdf e manual Builder https://www.dinamize.com.br/builder/ . Não foram estudados integralmente nesta revisão; não alegar cobertura completa dos editores.

## 3. Fontes oficiais do ambiente Claude
- Criação de habilidades: https://support.claude.com/pt/articles/12512198-como-criar-habilidades-personalizadas — estrutura de pasta, metadados e ZIP.
- Uso de habilidades: https://support.claude.com/pt/articles/12512180-usar-habilidades-no-claude — upload, ativação e compartilhamento.
- Claude no Chrome: https://support.claude.com/pt/articles/12012173-comece-com-claude-no-chrome — interação com navegador em sessões compatíveis.
- Cowork no painel lateral: https://support.claude.com/pt/articles/15520349-use-claude-cowork-na-web-desktop-e-mobile — disponibilidade e dependências de configuração.

Essas fontes sustentam a arquitetura de validação, não confirmam que o usuário específico possui todos os recursos habilitados. A skill não inclui motor de navegador, extensão, infraestrutura, MCP, código executável ou integração. As confirmações do ambiente continuam obrigatórias.

## 4. Cobertura por módulo
| Módulo | Nível atual | Próxima evidência necessária |
|---|---|---|
| Segmentação Temperatura=Quentes | U + P + V | Caminho e condição persistida em homologação |
| E-mail pontual/modelo/agendamento | D + P + V | Conferir assistente atual, modelo, remetente, timezone |
| Fluxo de repique | U + P + V | Gatilho exato, envio futuro, recebimento, espera, condição e reentrada |
| Contatos, campos, marcadores | D parcial + P | Mapa de cadastro, atualização e tipos atuais |
| Importação | D parcial + P | Tela de mapeamento e política de atualização |
| Relatórios | D parcial + P | Métricas, denominadores e caminhos atuais |
| WhatsApp e SMS | D parcial + P | Telas atuais e regras do plano |
| Web Push | D (categoria) + P + V | Tutorial e execução guiada |
| LP, formulários, pop-ups, tracking | D parcial + P | Editores, publicação e eventos observados |
| Integrações e webhooks | D parcial + P | Verificação de cada conector específico |
| API | D parcial + V | Export oficial de documentação, sem executar API |
| CRM, RFM, IA, receita | V | Documentação e demonstração guiada |
| Administração, LGPD | D parcial + P | Políticas oficiais completas e permissões atuais |

## 5. Lacunas prioritárias
P0: provar que a segmentação salva admite Temperatura=Quentes; provar seleção de envio original ainda agendado; provar semântica de recebimento e ausência de abertura, prazo e não repetição; confirmar timezone; definir assunto/conteúdo do repique. P1: registrar cliques e estados na versão atual; validar escolha de modelo, política de elegibilidade, comportamento de reedição/cancelamento e duplicidades. P2: completar documentação de todos os módulos, incluindo CRM, Web Push, RFM, relatórios e IA. Não ampliar autonomia para operações não homologadas até completar testes.

## 6. Modelo para registrar novos aprendizados
```text
Data e versão da UI:
Conta de homologação (identificação não sensível):
Módulo e tarefa:
Fonte/documento ou demonstrador:
Pré-requisitos:
Caminho observado (rótulos exatos):
Campos e valores permitidos:
Efeitos de salvar:
Validação pós-gravação:
Exceções e recuperação:
Aprovação necessária:
Teste realizado e resultado:
Responsável pela revisão:
```

Substituir procedimentos V por H somente com evidência de execução; manter histórico de mudanças. Não copiar conteúdos de clientes nem screenshots com PII para a base de treinamento.

## 7. Atualização v0.3.0 (10/12/2026)
- P0 "Temperatura=Quentes em segmentação salva": **resolvido (V/H)** — filtro salvo e usado em envio real, 3/3 entregues.
- P0 "seleção de envio original ainda agendado": **parcialmente resolvido** — a UI só lista envios não enviados em "Não visualizaram"; execução completa pendente.
- Novas fontes oficiais lidas: ver `${CLAUDE_PLUGIN_ROOT}/knowledge/produto/documentacao-oficial.md` (O1–O11).
- Base de conhecimento modular e matriz de competências: `${CLAUDE_PLUGIN_ROOT}/KNOWLEDGE_INDEX.md` e `CAPABILITIES.md`.

## Lacunas registradas em 10/12/2026 (Sessão 7 — landing pages)
- Novo editor Dinamize Builder (beta) não testado. [RESOLVIDO em 10/12/2026, sessão 8 — ver `knowledge/procedimentos/landing-pages.md`]
- Publicação de LP (domínio próprio, URL amigável, efeito da Data de término) não validada; depende de autorização.
