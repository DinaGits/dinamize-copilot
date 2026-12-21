# Distribuição

## Dois repositórios
| Repositório | Visibilidade | Papel |
|---|---|---|
| `DinaGits/dinamize-copilot` | **Hoje: público.** O desenho exige privado | Fonte de verdade: conhecimento completo, treinamento, testes, scripts |
| `DinaGits/dinamize-copilot-dist` | Público (a criar, **ainda não existe**) | Recebe somente os arquivos aprovados, gerados de um commit identificado |

> **Atenção:** o repositório-fonte é público e o histórico dele contém nomes internos (conta de teste, cliente, mantenedor). Tornar privado exige aprovação do dono e **não** apaga o que já foi exposto. Decisão pendente (ver `docs/project-status.md`).

## Pipeline
1. Alteração aprovada em PR → `main` (somente o mantenedor faz merge).
2. `scripts/build_dist.py` (workflow "Pacote candidato") gera `dist/` do commit: ZIP interno, ZIP do cliente, `marketplace-publico/`, `SHA256SUMS.txt` e `MANIFEST.json` com o commit de origem. Falha se houver termo interno, nome anterior do produto ou e-mail não permitido. O ZIP é reprodutível.
3. O pacote fica como **artefato privado do GitHub Actions**. Não há publicação automática.
4. Homologação (ver `evaluations/homologacao-real-claude.md`).
5. Publicação: workflow "Publicar no repositório público" (disparo manual, ambiente `publicacao` com aprovação obrigatória, segredo de escrita só nesse ambiente) copia `marketplace-publico/` para o repositório público. Marcar a versão com tag.
6. Rollback: republicar o commit/tag anterior **com versão maior** (usuário só recebe se a versão mudar) e registrar no CHANGELOG.

Regra de sanitização: `distribution/sanitize-cliente.json` (substituições + `proibidos`). Todo termo interno novo entra ali. O pacote do cliente contém só `plugins/dinamize-copilot/`; o plugin de treinamento, `training/`, `evaluations/`, `security/` e `docs/` não vão.

## Instalação pelo cliente (resumo; passo a passo em `docs/instalacao-cliente.md`)
- Marketplace: Personalizar > Plugins > Adicionar marketplace > `DinaGits/dinamize-copilot-dist`; ou arquivo ZIP do release.
- Usa a **própria conta Claude** do cliente (plano pago). Não copia prompts, não precisa de GitHub.

## Licença
Código público não é código aberto. `LICENSE` é proprietário ("todos os direitos reservados") com concessão de uso aos clientes da Dinamize para operarem as próprias contas. Manter assim; escolher licença aberta seria decisão comercial/jurídica fora do escopo. **[PE: revisão jurídica]** — e o texto precisa citar o pacote público.

## Custos
Sem custo de infraestrutura: GitHub Free (repositórios e Actions de uso leve) e assinatura Claude do próprio cliente. Nenhum serviço pago é criado. Repositório privado com sincronização de organização exige que o Claude acesse repositório privado pelo app GitHub do Claude (sem custo adicional conhecido; **[PE]** confirmar no plano do cliente).
