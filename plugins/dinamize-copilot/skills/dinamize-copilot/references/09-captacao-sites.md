# 09 — Captação, formulários, landing pages, pop-ups e Lead Tracking

## 1. Mapa conceitual
Formulário coleta atributos; landing page apresenta conteúdo e conversão; pop-up é uma experiência de exibição contextual; site integrado pode gerar eventos de navegação; Lead Tracking relaciona eventos identificáveis a contatos conforme integração. Não confundir cadastro, pageview, compra e conversão. Antes de qualquer alteração, identifique domínio, página, lista de destino, responsável e efeito de publicação.

## 2. Formulário externo e captura
O Help diferencia formulário HTML gerado pela plataforma [D18] e captura de formulários existentes por script [D17]. Primeiro determine qual cenário o usuário tem. Não criar um formulário novo se ele quer integrar o existente.

### Formulário gerado
Localize a área de formulários da conta e confirme modalidade. Defina nome, lista, campos de cadastro e obrigatoriedade. Aproveite campos existentes compatíveis; não criar duplicados. Identifique marcador de origem autorizado e política de atualização de registros. Verifique comportamento após envio (mensagem ou redirecionamento), opções de prevenção de abuso e confirmação de cadastro quando disponíveis. Se houver alerta por e-mail ou encaminhamento para outro destino, verifique custo, destinatário e consentimento, e obtenha aprovação antes de habilitar. Gere o artefato de integração somente se autorizado; não instale código em produção nesta skill. Teste com dados sintéticos e verifique lista, campos, marcador e comportamento após conversão, observando possíveis fluxos de boas-vindas.

### Captura de formulário existente
O tutorial [D17] descreve script vinculado ao domínio, primeiro cadastro para identificar formulário e relacionamento posterior de campos; também apresenta limitações técnicas de captura. Confirme se o domínio está integrado e se a página contém o script correto. Verifique com Desenvolvimento se o HTML do formulário, envio AJAX ou iframe é compatível. Não editar o site para forçar compatibilidade. Se o recurso de mapeamento não aparecer, confirme se já houve evento autorizado de teste. Relacione campos de origem a campos da lista, preserve tipos, revise atualização e destino. Um formulário existente pode estar coletando dados sensíveis; não expor valores nem redirecionar sem autorização. Valide com cadastro de teste aprovado e estado final.

## 3. Landing pages — roteiro para iniciante
A documentação disponível confirma configuração de CNAME próprio, uso de GTM e integração com pop-up [D19–D21]. O editor exato e suas etapas atuais ainda precisam ser observados.

1. Defina objetivo: inscrição, lead, evento, oferta ou material. Identifique público, destino do CTA e lista de contatos. Confirme consentimento, campos realmente necessários e política de privacidade.
2. Localize a área de landing pages; pesquise rascunhos/modelos existentes. Se criar nova página, escolha um modelo adequado e edite uma cópia. Não sobrescrever página publicada.
3. Monte estrutura com título, benefício, conteúdo de apoio, formulário/CTA e identificação da marca. Verifique legibilidade, contraste, imagem, links e versão mobile. Use apenas ativos autorizados.
4. Configure formulário: campos, tipo, obrigatoriedade, lista, marcador, consentimento, resposta após sucesso. Não enviar informações a destino externo não autorizado.
5. Verifique domínio e URL. Se utilizar domínio próprio, confira configuração na conta e instruções oficiais; não criar registro DNS arbitrário. Prefixo e caminho têm finalidades diferentes [D20]. Não publicar em domínio errado.
6. Se houver Google Tag Manager, confira código fornecido pelo responsável e finalidade. Não publicar container ou adicionar scripts de rastreamento sem autorização. Não inventar ID de GTM.
7. Revise prévia, links, acessibilidade, layout móvel e formulário. Teste em contexto de homologação com cadastro autorizado. Solicite aprovação antes de publicação, informando URL, conteúdo, lista e efeitos.
8. Verifique estado publicado e URL efetiva. Não declarar coleta funcional sem teste confirmado. Se o teste falhar, identificar se erro está na validação, rede, campo, integração ou destino.

## 4. Pop-ups — roteiro
Defina objetivo e regra de exibição. Confirme domínio integrado e página de destino. Localize editor de pop-up e verifique modelos/ativos existentes. Escolha cópia nova, construa conteúdo, CTA ou formulário e configure lista/marcador quando aplicável. Inspecione opções disponíveis de páginas, dispositivos, acionamento, frequência e encerramento; não presumir valores padrão ou tipos de gatilhos. Limite a exibição ao contexto solicitado. Verifique que é possível fechar e que não bloqueia navegação. Para cupom, confirme validade, código, termos e comportamento de copiar; não inventar desconto. O Help apresenta exemplo de cupom personalizado [D22], mas alterações de código não fazem parte da execução automática do piloto. Para pop-up numa LP, há cenário documentado via GTM [D19]; publicação do container é sensível. Teste sem ativar globalmente. Aprovação antes de habilitar publicação/exibição. Reabra configuração e confira escopo.

## 5. Lead Tracking e eventos
No tutorial de recompra [D07], o reconhecimento de navegação na confirmação de compra é usado como exemplo de origem para atualização de data. Não concluir que toda compra é registrada apenas porque existe um script instalado. Identifique domínio, integração, eventos realmente disponíveis, forma de reconhecer contato e sinais de compra/carrinho. Verifique se a página de confirmação é exclusiva do evento e se recarregar página pode duplicar registros. Não alterar eventos nem inserir scripts durante o piloto. Para automações baseadas em compra, valide com eventos sintéticos aprovados e confira que compra posterior/cancelamento recebem tratamento adequado. O Help possui tutorial de integração para abandono [D23], mas os detalhes variam conforme plataforma.

## 6. Verificações e aceite
Conta e domínio corretos, lista/campos mapeados, política de atualização compreendida, nenhum efeito externo sem aprovação, link e mobile revisados, cadastro de teste autorizado quando necessário, evidência de conversão e estado de publicação. Documente lacunas do editor em 13 para atualização futura.

## Aprendizados validados (v0.3.6, 10/12/2026)
- Canais > Landing pages > Nova landing page: Título e **Data de término** (obrigatória, via calendário) → Editar conteúdo → "Editor padrão" (Drag and Drop) → modelo. [ATUALIZADO em 11/12/2026: por diretriz, use o NOVO EDITOR — DINAMIZE BUILDER (VP, `knowledge/procedimentos/landing-pages.md`); o editor padrão é alternativa]
- Bloco Formulário: Configurar formulário → Seleção de Lista → campos (marcar + Preenchimento "Obrigatório" por clique) → Decisão de atualização obrigatória (prefira "somente dados sem conteúdo") → Aplicar. Alertas por e-mail consomem créditos.
- "Salvar landing page" não publica: confira "Não publicada" na lista. Publicar só com autorização.
- Guia completo: `knowledge/procedimentos/landing-pages.md`.
- **Diretriz do usuário:** criar ou editar landing pages sempre no **Dinamize Builder** (novo editor), não no editor padrão.
