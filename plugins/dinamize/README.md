# Dinamize Nexos.jr

Copiloto analista sênior de Marketing e CRM para o time de CS/Onboarding da Dinamize. Opera a plataforma pelo Claude in Chrome, de forma autônoma, com aprovação só em ações críticas.

## Como usar
Diga "Nexos" ou "abrir menu Dinamize". O Nexos.jr pergunta a conta e o objetivo e mostra o menu numerado: 1 Contatos, 2 E-mail, 3 Automações e captação, 4 Relatórios, 5 Diagnóstico, 0 Livre.

## Skills incluídas
- dinamize-nexos-jr: menu e roteamento
- dinamize-copilot: operador geral e jornada de repique (suas referências 00-13)
- dinamize-popup-incrivel: pop-ups e roletas (sempre inativos)
- dinamize-contatos-segmentacao, dinamize-email-campanhas, dinamize-automacoes-captacao, dinamize-relatorios-crm (novas)

## Memória operacional (Google Drive)
Toda execução consulta e atualiza a pasta `AGENTE_DINAMIZE` no Google Drive do usuário (estrutura real, criada em dez/2026):
- `indice_geral.md` — ponto de entrada, lido antes de qualquer execução
- `00_CONTEXTO_CLIENTE/` — contexto da conta, regras operacionais e particularidades descobertas
- `01_PLAYBOOKS/` (`INDEX.md` + `procedimentos/`) — procedimentos documentados (validados ou pendentes de validação)
- `02_HISTORICO/` (`INDEX.md` + relatórios individuais) — um registro por execução (objetivo, skill usada, caminho no navegador, resultado, erros, tempo, evidência)
- `03_APRENDIZADOS/` (`melhorias_propostas/` + `procedimentos_pendentes/`) — descobertas e melhorias ainda não incorporadas a um playbook oficial
- `04_MODELOS/` — modelos de playbook, relatório de execução e aprendizado
- `05_CONTROLE/` — `controle_procedimentos.md` (status/validações) e `instrucoes_memoria.md`, a fonte de verdade do protocolo

O protocolo completo (consultar → executar → registrar → aprender) está em `skills/dinamize-copilot/references/00-memoria-operacional.md`, que também remete a `05_CONTROLE/instrucoes_memoria.md` no Drive, e é seguido por todas as skills de execução. Isso reduz, execução após execução, o tempo e a quantidade de interações com o navegador necessárias para repetir uma tarefa já conhecida numa conta.

## Requisitos
Extensão Claude in Chrome conectada e sessão da Dinamize logada. Conector do Google Drive conectado para a memória operacional (sem ele, as skills seguem funcionando, mas sem consultar/registrar em `AGENTE_DINAMIZE`).

## Estado
v0.2.0, não homologada em conta real; as skills novas reaproveitam as referências do dinamize-copilot.

## v0.3.0 — Agente sênior (10/12/2026)
Base de conhecimento modular na raiz (`KNOWLEDGE_INDEX.md` é o ponto de entrada), matriz de competências (`CAPABILITIES.md`), log de treinamento, playbooks de ciclo de vida, cenários por segmento, casos de teste e backlog. Skills novas: `dinamize-estrategia-crm` e `dinamize-diagnostico`. Nada das versões anteriores foi removido.

## Instalação (Dinamize Copilot 0.1.0)
- Claude (web, desktop, Cowork): Personalizar → Plugins → Adicionar → Enviar plugin (zip da Release).
- Claude Code: `/plugin install dinamize-copilot --marketplace DinaGits/dinamize-copilot` (requer acesso ao repositório privado).
- Repositório e documentação: `DinaGits/dinamize-copilot` (`docs/deployment.md`).
