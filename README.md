# Dinamize Copilot

Plugin oficial da Dinamize para o Claude: especialista em Dinamize Marketing e CRM que opera a plataforma pelo **Claude in Chrome**, com procedimentos, playbooks e regras de segurança. Este repositório é a **fonte de verdade** (conhecimento, skills, treinamento, distribuição). Não há extensão, app ou servidor.

| Quero… | Veja |
|---|---|
| Instalar (cliente) | [docs/instalacao-cliente.md](docs/instalacao-cliente.md) |
| Atualizar | [docs/atualizacao-cliente.md](docs/atualizacao-cliente.md) |
| Entender a arquitetura e as decisões | [docs/architecture.md](docs/architecture.md) |
| Treinar/evoluir o conhecimento | [docs/continuous-learning.md](docs/continuous-learning.md) |
| Distribuir | [docs/distribution.md](docs/distribution.md) |
| Compatibilidade com o Claude | [docs/compatibility.md](docs/compatibility.md) |
| Ver estado, limites e pendências | [docs/project-status.md](docs/project-status.md) · [docs/technical-limitations.md](docs/technical-limitations.md) |
| Migração de conhecimento | [docs/migration-report.md](docs/migration-report.md) |
| Segurança | [SECURITY.md](SECURITY.md) · [security/](security/) |

## Estrutura
`plugins/dinamize-copilot` (plugin do cliente) · `plugins/dinamize-copilot-treinamento` (interno) · `training/` · `evaluations/` · `security/` · `distribution/` · `scripts/` · `tests/` · `docs/`.

## Comandos
```
python3 scripts/validate.py                 # validação estrutural
python3 -m unittest discover -s tests       # testes
python3 scripts/build_dist.py               # pacote candidato em dist/ (exige commit)
```
Versão atual: 0.3.0 ([CHANGELOG](CHANGELOG.md)). Licença: proprietária ([LICENSE](LICENSE)).
