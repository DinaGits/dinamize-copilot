# Manutenção

## Rotina
| Frequência | Tarefa |
|---|---|
| A cada PR | `python3 scripts/validate.py` e `npm test` (o CI repete) |
| Mensal | Rever `backlog/backlog.md` e `CAPABILITIES.md`; revisar comandos com evidência `PE` |
| A cada mudança visível na Dinamize | Atualizar `knowledge/navegacao.md` e `content/routes.json` (padrões de rota) |
| Trimestral | Reler a documentação oficial de plugins do Claude e do Chrome (mudam com frequência) |

## Teste manual da extensão (antes de cada release)
1. `python3 scripts/build_dist.py` e carregar `chrome-extension/` sem compactação.
2. Abrir `panel.dinamize.com` logado: o chip do painel mostra módulo e tela.
3. Navegar por Segmentações, Envios (e-mail), Fluxos, Landing pages e Relatórios: a tela muda sem recarregar.
4. Em Fluxos, "◎ Pausar automação" destaca o botão.
5. Abrir um comando nível 4: aparece o aviso; "Copiar e abrir o Claude" copia e abre claude.ai.
6. Abrir um site qualquer: o painel mostra "Fora da Dinamize" e não lê a página.
7. Guias: marcar itens do checklist, fechar e reabrir — continuam marcados.

## Arquivos gerados (não editar à mão)
`chrome-extension/data/*.json` e `content-manifest.json` — gerados por `scripts/build_content.py`.
