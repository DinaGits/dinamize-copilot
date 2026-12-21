# Manutenção

| Frequência | Tarefa |
|---|---|
| A cada PR | `python3 scripts/validate.py` e `python3 -m unittest discover -s tests` (o CI repete) e `claude plugin validate plugins/dinamize-copilot` |
| Mensal | Rever `training/backlog.md`, `CAPABILITIES.md` e registros `pending-validation`; revisar itens `PE` |
| A cada mudança visível na Dinamize | Atualizar `knowledge/produto/navegacao.md` e `mapa-de-telas.md` |
| Trimestral | Reler a documentação oficial de plugins e de Claude in Chrome (mudam com frequência) e `docs/compatibility.md` |
| A cada release | Versão em `plugin.json` (dois plugins), menu, CHANGELOG; pacote candidato; homologação real |

Todo termo interno novo (cliente, conta, pessoa) entra em `distribution/sanitize-cliente.json`.
