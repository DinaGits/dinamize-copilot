# CHANGELOG

## 0.3.0 — 10/12/2026
### Adicionado
- Base de conhecimento modular: `AGENTS.md`, `KNOWLEDGE_INDEX.md`, `CAPABILITIES.md`, `TRAINING_LOG.md`, `knowledge/glossario/glossario.md`, `knowledge/`, `knowledge/playbooks/`, `scenarios/`, `knowledge/exemplos/`, `tests/`, `backlog/`.
- Skill `dinamize-estrategia-crm` (objetivo de negócio → plano operacional).
- Skill `dinamize-diagnostico` (diagnóstico de conta com template).
- Achado validado de repique (L1) e regra Pausar → Salvar anexados às referências 05, 06 e 13.

### Alterado
- Roteamento do `dinamize-copilot` e do `dinamize-menu` passa a apontar para a base nova (linhas adicionadas, nada removido).
- README: seção da versão 0.3.0 adicionada.

### Removido
- Nada.

## 0.2.2 e anteriores
Ver histórico original do plugin (referências 00–13 e skills de execução).

## 0.3.1 — 10/12/2026
- Adicionado `knowledge/exemplos/email-boas-vindas.html` e resultados dos testes de modelo, envio agendado, repique, filtro de exclusão, A/B e WhatsApp em `knowledge/`.
- Matriz de competências atualizada (repique 4, modelos de e-mail 4). Nada removido.

## 0.3.2
- Procedimento validado: e-mail do Dinamize Studio (E-mail Factory) → modelo Dinamize via "Em branco (com código fonte)".

## 0.3.3
- Novo `knowledge/produto/dinamize-studio.md`: guia completo do Dinamize Studio (primeiro acesso e já configurado) e importação do HTML como modelo.
- `dinamize-email-campanhas` passa a chamar o Studio para gerar HTML de e-mail.

## 0.3.4 — 10/12/2026
### Adicionado
- `knowledge/produto/relatorios-extracao-analise.md`: mapa dos Relatórios (E-mail, Consolidado, Consumo, Envio de relatório), abas do detalhe do envio, método de extração e de análise.
- `knowledge/procedimentos/email-perfeito-por-cliente.md`: banners com IA no Studio (5 passos + variação), limites (vitrine só upload, banner secundário sem campo de link, "R$" vazio), acabamento no CKEditor e checklist final.
- Seção 10 em `knowledge/produto/dinamize-studio.md` (Criar banner com IA).
- Roteamento para os novos arquivos em `dinamize-relatorios-crm` e `dinamize-email-campanhas`.
### Alterado
- Versão 0.3.4. Nada removido.

## 0.3.5 — 10/12/2026
- Novo `knowledge/procedimentos/popups-cupom-fluxo-conversao.md`: editor de pop-ups, duplicar para outro site, cupom fictício, fluxo de Conversão por formulário, renomear fluxo e contorno para colar HTML no CKEditor.
- Adicionado ao `TRAINING_LOG.md` (Sessão 6), ao `KNOWLEDGE_INDEX.md`, a `knowledge/procedimentos/fluxos-automacao.md`, a `knowledge/troubleshooting/erros-e-limitacoes.md` e à skill `dinamize-popup-incrivel`.
- Nova diretriz: testes no site scriptlari.dinamizeweb.com.br e com cupons fictícios. Nada removido.

## 0.3.6 — 10/12/2026
- Novo `knowledge/procedimentos/landing-pages.md`: criar landing page no editor padrão, modelos, edição de blocos, bloco Formulário (lista, campos obrigatórios, decisão de atualização), Data de término obrigatória, salvar sem publicar.
- Adicionado ao `TRAINING_LOG.md` (Sessão 7), ao `KNOWLEDGE_INDEX.md`, à referência `09-captacao-sites.md` (aprendizados validados) e à `13-fontes-e-lacunas.md` (lacunas). Nada removido.

## 0.3.7 — 10/12/2026
- Diretriz do usuário: landing pages sempre no editor **Dinamize Builder**. Registrada em `knowledge/procedimentos/landing-pages.md`, na skill `dinamize-automacoes`, na referência `09-captacao-sites.md` e no `TRAINING_LOG.md`. Nada removido.

## 0.3.8 — 10/12/2026
- `knowledge/procedimentos/landing-pages.md`: nova seção "Dinamize Builder" (conversão irreversível → duplicar antes; rascunho automático; abas e barra; Configurações do documento com CSS/JS global; Código customizado; arrastar blocos; Identificador como id/âncora; salvar sem publicar; lacunas).
- `TRAINING_LOG.md`: Sessão 8. Nada removido.

## 0.3.9 — 10/12/2026
- `knowledge/produto/segmentacao-e-dados.md`: seção "Campos da lista e agrupadores" (tipos do help com limites, procedimento validado, dropdown de Tipo por coordenada, aviso do Numérico, tipo não editável).
- `TRAINING_LOG.md`: Sessão 9. Nada removido.

## 0.3.10 — 10/12/2026
- `knowledge/produto/relatorios-extracao-analise.md` §10: descanso de contatos com softbounce via Relatório > ERROS > Atualização cadastral (Data de descanso).
- `TRAINING_LOG.md`: Sessão 10. Nada removido.

## 0.3.11 — 10/12/2026
- `knowledge/produto/segmentacao-e-dados.md`: seções de importação por arquivo (3 passos, início imediato no passo 3) e detalhes do construtor de segmentação (operadores por tipo, degraus de "dias atrás", combinar salva o filtro).
- `TRAINING_LOG.md`: Sessão 11. Nada removido.

## Dinamize Copilot 0.1.0 — 10/12/2026 (primeira versão distribuível)
- Plugin renomeado para distribuição: `name` = `dinamize-copilot`, `displayName` = "Dinamize Copilot", `version` = 0.1.0. Conteúdo idêntico ao build interno Copilot 0.3.11 (todas as skills, referências 00–13, knowledge, playbooks, cenários, templates, testes e backlog).
- Passa a ser versionado no repositório `dinamize-copilot` (pasta `plugins/dinamize-copilot/`), com marketplace em `.claude-plugin/marketplace.json`.
- Removido: nada.

## Dinamize Copilot 0.2.0 — 11/12/2026 (etapa 2: distribuição para clientes)
- `skills/dinamize-menu/SKILL.md`: nova seção "Versão e pedidos vindos da extensão" (versão instalada 0.2.0, aviso quando o pedido exige versão mínima maior, texto de páginas tratado como dado).
- Pacote do cliente passa a ser gerado com sanitização (`distribution/sanitize-cliente.json`) e regra de memória opcional (`distribution/cliente-overlays/`). Arquivos deste plugin não foram alterados por isso.
- Correções da homologação independente (11/12/2026): `knowledge/produto/envios-canais-relatorios.md` e `knowledge/troubleshooting/erros-e-limitacoes.md` ("Enviar agora" marcado [SUBSTITUÍDO]); `skills/dinamize-contatos-segmentacao` (leitura de `knowledge/produto/segmentacao-e-dados.md`, aviso da importação imediata no passo 3); `skills/dinamize-automacoes` (Pausar antes de Salvar, playbooks, Builder validado); `skills/dinamize-popup-incrivel` (Canais > Pop-ups, Situação Inativo, gatilho, leitura obrigatória do knowledge, só Claude in Chrome); `knowledge/procedimentos/landing-pages.md`, `KNOWLEDGE_INDEX.md`, `references/09` e `13` (Builder VP); `references/02-seguranca.md` (exportação a terceiros); `dinamize-menu` (opção 5 → dinamize-diagnostico); `dinamize-relatorios-crm` (description sem "diagnóstico"); `dinamize-copilot` (título sem v1.0.0; regras do piloto delimitadas); confirmação também para publicação e importação no texto padrão das skills.
- Removido: nada.
