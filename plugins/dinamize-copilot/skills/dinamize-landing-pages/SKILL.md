---
name: dinamize-landing-pages
description: "Cria landing pages e formulários de captação na Dinamize no editor Dinamize Builder, salvando sempre como rascunho não publicado. Use quando o usuário pedir landing page, página de captura, formulário de cadastro ou página de oferta na Dinamize."
---

# Dinamize Copilot — Landing pages e formulários

**Objetivo:** criar e ajustar landing pages e formulários de captação com qualidade, deixando-os **salvos e não publicados** até a aprovação.
**Escopo:** landing pages (Dinamize Builder e editor padrão) e formulários. Pop-up/roleta: `dinamize-popup-incrivel`. Fluxo que entrega cupom ou boas-vindas: `dinamize-automacoes`.

## Pré-requisitos
Siga o orquestrador `dinamize-copilot`: leia antes de operar `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/01-operacao-navegador.md` e `02-seguranca.md`. Claude in Chrome conectado, sessão logada, lista de destino e consentimento definidos.

## Referências
- Obrigatória: `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/landing-pages.md` (inclui a seção "Dinamize Builder") e `${CLAUDE_PLUGIN_ROOT}/skills/dinamize-copilot/references/09-captacao-sites.md`.
- Passo a passo curto: guia "Landing page como rascunho" em `${CLAUDE_PLUGIN_ROOT}/knowledge/procedimentos/guias-rapidos.md`.

## Procedimento
1. Para criar ou editar landing pages use **sempre o editor "NOVO EDITOR (BETA) — DINAMIZE BUILDER"** no modal "Qual editor você deseja usar?". Não use o editor padrão (Drag and Drop) sem pedido explícito. [Diretriz do responsável, 10/12/2026; Builder validado VP em 11/12/2026 — siga `knowledge/procedimentos/landing-pages.md`, seção "Dinamize Builder".]
2. Procure páginas existentes equivalentes antes de criar. Crie em rascunho.
3. Formulário: confira campos, lista de destino e consentimento. Preencha a **Data de término** obrigatória.
4. Salve **sem publicar** e confira "Não publicada" na listagem.
5. **Publicar exige aprovação explícita** com resumo (URL, lista de destino, campos, data de término).

## Regras de segurança
Publicar é ação crítica. Nunca publique em domínio de produção sem autorização. Em testes, use prefixo `TREINAMENTO_` e dados fictícios. Não coletar dados além dos necessários.

## Critério de conclusão
Página reaberta na listagem, estado "Não publicada", formulário apontando para a lista correta; pendências de aprovação listadas.

## Tratamento de erros e limitações
Consulte `${CLAUDE_PLUGIN_ROOT}/knowledge/troubleshooting/erros-e-limitacoes.md`. Aprendizados novos entram no resumo final como "observação nova".

## Exemplo
"Crie uma landing page de pré-cadastro" → Builder → formulário com lista e campos → data de término → salvar → conferir "Não publicada" → pedir aprovação para publicar.
