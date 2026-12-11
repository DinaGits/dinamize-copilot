# Implantação e distribuição

Pesquisa feita em 10/12/2026 na documentação oficial (fontes no fim). Nem todo ambiente do Claude usa o mesmo mecanismo; a tabela mostra o caminho suportado em cada um.

## Matriz de ambientes

| Ambiente | Como o cliente recebe o plugin | Usa o plugin como está? | Observações |
|---|---|---|---|
| Claude na web e aba Chat do Claude Desktop | Upload do zip: **Personalizar → Plugins → Adicionar → Enviar plugin** | Sim (skills) | Plugin fica salvo na conta e aparece também no Cowork e no Claude Code |
| Claude Cowork | Mesmo upload, ou marketplace da organização | Sim | Hooks e subagentes só rodam no Cowork (este plugin não usa) |
| Claude in Chrome (painel lateral) | Herda os plugins da conta | Sim | É onde o agente **opera** a Dinamize. Painel roda como sessão Cowork nos planos Max e Team, em expansão para Pro; no Enterprise depende do admin |
| Organização Team/Enterprise | Admin em **Configurações da organização → Plugins e skills**: upload do zip (< 50 MB) ou **sincronização com GitHub** (repositório privado/interno) | Sim | Exige Cowork e Skills habilitados na organização |
| Claude Code (CLI) | `/plugin marketplace add DinaGits/dinamize-copilot` e `/plugin install dinamize-copilot@dinamize` | Sim | Repositório privado: o usuário precisa de acesso git. Para clientes, preferir o zip |
| Skills via API | Upload de skills pela API (Agent Skills) | Exige adaptação | Consome créditos de API (custo de quem chama), não a assinatura do cliente. Não implementado |
| Extensão Dinamize Copilot | Zip da Release → `chrome://extensions` → Modo do desenvolvedor → Carregar sem compactação; depois, Chrome Web Store | Independe do Claude | Guia funciona sem Claude; integração por cópia de prompt |

## Planos do Claude necessários

| Recurso | Free | Pro | Max | Team | Enterprise |
|---|---|---|---|---|---|
| Extensão Dinamize Copilot (guia, comandos, checklists) | ✓ | ✓ | ✓ | ✓ | ✓ |
| Colar prompts preparados no Claude | ✓ (chat comum, sem o plugin garantido) | ✓ | ✓ | ✓ | ✓ |
| Plugin/skills Dinamize Copilot | Não confirmado — tratar como indisponível | ✓ | ✓ | ✓ | ✓ (admin habilita Skills) |
| Claude in Chrome operando a Dinamize | ✗ | ✓ | ✓ | ✓ | ✓ (admin habilita) |
| Distribuição centralizada pela organização | ✗ | ✗ | ✗ | ✓ | ✓ |

Disponibilidade muda com frequência: confirme em support.claude.com antes de prometer a um cliente.

## Pacotes gerados (`python3 scripts/build_dist.py` ou Release no GitHub)
| Arquivo | Para quem |
|---|---|
| `dinamize-copilot-cliente-vX.zip` | Clientes. Sem `TRAINING_LOG.md` e `backlog/` (substituídos por aviso, para não quebrar referências) |
| `dinamize-copilot-interno-vX.zip` | Time Dinamize (CS/Onboarding) |
| `dinamize-copilot-chrome-vX.zip` | Extensão |
| `SHA256SUMS.txt` | Conferência de integridade |

## Publicar uma versão
1. Atualize as versões (`plugin.json`, `marketplace.json`, `chrome-extension/manifest.json`, `package.json`) e o `CHANGELOG.md`.
2. `python3 scripts/validate.py && npm test`.
3. Após aprovação e merge na `main`, execute manualmente o workflow Release na `main` com a versão `vX.Y.Z`. Ele cria um rascunho. O mantenedor revisa os artefatos e publica após aprovação. A publicação do rascunho cria o tag.
4. Clientes: reenviar o zip (upload com o mesmo nome substitui a versão anterior). Organizações com GitHub sync: disparar sincronização.

## Atualização
- **Plugin**: nova Release → novo upload (individual) ou sincronização (organização). No Claude Code, `/plugin marketplace update dinamize`.
- **Extensão**: conteúdo novo vai embutido em nova versão da extensão. A atualização remota de conteúdo (só JSON, verificado por SHA-256) já está implementada, mas desativada até existir um host público aprovado para o conteúdo do cliente (ver `technical-limitations.md`).

## Transferência para uma organização
O repositório foi criado em `DinaGits` porque a conta não tinha organização disponível. Para transferir: Settings → Danger Zone → Transfer ownership → organização da Dinamize. O GitHub redireciona a URL antiga; atualize `README.md`, `docs/` e os comandos `/plugin marketplace add`.

## Fontes oficiais consultadas
- [Claude Code — marketplace reference](https://code.claude.com/docs/en/plugins/marketplace-reference.md) e [host marketplace](https://code.claude.com/docs/en/plugins/host-marketplace)
- [Gerenciar plugins para sua organização](https://support.claude.com/pt/articles/13837433-gerenciar-plugins-para-sua-organizacao)
- [Plugins overview](https://claude.com/docs/plugins/overview) e [Cowork plugins](https://claude.com/docs/cowork/guide/plugins)
- [Use plugins in Claude](https://support.claude.com/en/articles/13837440)
- [Get started with Claude in Chrome](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)
- [Chrome — Improving security in Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate/improve-security) e [MV3 requirements](https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements)
