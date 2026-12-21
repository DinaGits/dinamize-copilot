# Compatibilidade com o Claude

Fontes: documentação oficial da Anthropic consultada em 21/12/2026 (plugins, skills, marketplaces, descoberta e atualização de plugins). Itens marcados **[PE]** não foram confirmados em conta real.

| Tema | Situação | Evidência |
|---|---|---|
| Estrutura de plugin | `.claude-plugin/plugin.json` + `skills/<nome>/SKILL.md`; skills aparecem como `plugin:skill` | DO |
| Marketplace | Repositório Git com `.claude-plugin/marketplace.json` (`name`, `owner`, `plugins[]`) | DO |
| Superfícies | Skills carregam no Chat, Cowork e Claude Code; agentes e hooks só em Cowork e Claude Code (este plugin usa só skills) | DO |
| Planos | Plugins de diretório: Pro, Max, Team e Enterprise. Skills personalizadas exigem plano pago com execução de código | DO |
| Instalação no claude.ai/Desktop/Cowork | Personalizar > Plugins > Adicionar: marketplace do GitHub (público) ou enviar arquivo (.zip/.plugin, até 200 MB e 5000 arquivos) | DO |
| Instalação no Claude Code | `/plugin marketplace add <dono>/<repo>` e `/plugin install` | DO |
| Atualização | O usuário só recebe cópia nova quando a **versão calculada muda**. Subir commit sem mudar a versão não atualiza | DO |
| Atualização automática | Claude Code: desligada por padrão. claude.ai: "Verificar atualizações" e "Sincronizar automaticamente" (github.com) | DO |
| Sincronização por organização (Team/Enterprise) | Exige repositório **privado ou interno**; rejeita `bin/` na raiz | DO |
| Renomeação | Mapa `renames` no marketplace migra usuários | DO |
| Limites de skill | `name` ≤ 64 (minúsculas, números, hífens; sem "claude"/"anthropic"); `description` ≤ 1024 | DO |
| Carregamento progressivo | Metadados sempre; corpo da SKILL.md ao acionar; referências sob demanda | DO |
| Claude in Chrome | Extensão oficial; plano pago; operação com a sessão e permissões do usuário | DO |
| Skill do plugin aparecer no painel do Claude in Chrome | Visto em 11/12/2026 em conta de teste; reconfirmar com conta de cliente | PV [PE] |
| Plugins no Chat do claude.ai | A documentação atual diz que skills carregam no Chat. A limitação antiga (T14) está desatualizada; confirmar em piloto | DO / [PE] |
| Dependência de Google Drive | Nenhuma obrigatória | — |

## Limites objetivos
- O GitHub **não** empurra atualização para quem já instalou: é preciso subir a versão e o cliente atualizar (ou ativar sincronização).
- Para sincronizar uma organização Team/Enterprise automaticamente, o repositório precisa ser privado/interno. Isso conflita com repositório público; ver `docs/distribution.md`.
- Sem organização no GitHub (hoje `DinaGits`, conta pessoal), a gestão por papéis é limitada.
- Nenhuma homologação em conta real de cliente foi feita.
