# Roadmap

A preparação comercial, a evidência atual e as próximas aprovações estão no [estado técnico](project-status.md).

## v0.1.0 — 10/12/2026 (esta versão)
Repositório, plugin distribuível, marketplace, políticas, extensão MV3 com guia contextual e biblioteca de comandos, CI/release.

## v0.2.0 — Pronto para cliente (11/12/2026)
- [FEITO] Pacote do cliente sanitizado, memória no Drive opcional, persona interna removida no pacote.
- [FEITO] Canal público assinado, atualização de conteúdo, aviso de plugin, rollback, página de instalação e boas-vindas.
- [FEITO] "Abrir no Claude" com pedido preenchido.
- [PENDENTE] itens abaixo marcados sem [FEITO].

- Revisão editorial das skills para o cliente final (tirar persona interna, tornar a memória no Drive opcional e explicada).
- Piloto com 1–3 clientes; homologação dos comandos nível 4.
- Mapear editor de pop-ups (rota e botões) e seletores estáveis para destaque.
- Publicar a extensão na Chrome Web Store (com autorização) e política de privacidade.

## v0.3.0 — Conteúdo vivo
- [FEITO na v0.2.0, aguarda autorização para publicar] Host público para conteúdo do cliente; atualização remota (JSON + SHA-256 + assinatura).
- Alertas de configuração por tela (ex.: fluxo salvo sem pausar, LP sem data de término) baseados em leitura de estado visível.

## v0.4.0+ — Expansão
- Dinamize Atendo e CRM de Vendas (treinamento dedicado).
- Conector MCP oficial da Dinamize, se a Dinamize disponibilizar API pública com OAuth (substituiria parte da operação por navegador).
- Métricas de uso anônimas e opt-in.
