# Estado do projeto (21/12/2026)

**Versão:** 0.3.0 (plugin `dinamize-copilot` + plugin interno `dinamize-copilot-treinamento`). **Branch:** `codex/plugin-only-restructure`. PRs e branches anteriores (#1, #2, `codex/produto-comercial`, `feat/etapa2-distribuicao`) preservados.

## Pronto
Plugin-only; extensão removida; identidade única "Dinamize Copilot"; base modular; protocolo de aprendizado; validador, testes estruturais e pacote público reprodutível com checksums; workflows de CI, pacote candidato e publicação manual protegida; manuais.

## Validação (ver relatório do PR)
Estrutural e simulada. **Nada foi homologado em conta real de cliente nem pelo Claude real** (`evaluations/homologacao-real-claude.md`).

## Pendências que dependem de decisão do dono
1. Visibilidade de `DinaGits/dinamize-copilot` (hoje público; histórico contém nomes internos).
2. Criar `DinaGits/dinamize-copilot-dist` e o ambiente `publicacao` com aprovador.
3. Fornecer o pacote 0.3.11 original.
4. Merge do PR.
5. Licença e LGPD (revisão jurídica).

## Decisões de arquitetura
Em `docs/architecture.md`. Lacunas de conhecimento: `plugins/dinamize-copilot/knowledge/estrategias/mapa-de-cobertura-crm.md` e `training/backlog.md`.
