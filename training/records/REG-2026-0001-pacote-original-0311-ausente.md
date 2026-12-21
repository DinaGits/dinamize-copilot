---
id: REG-2026-0001
data: 2026-12-21
tipo: hipotese
status: pending-validation
modulo: Projeto (migração do conhecimento)
funcionalidade: Equivalência entre o plugin original 0.3.11 e o plugin distribuível 0.2.x
confianca: baixa
evidencia: PE
versao_do_conhecimento: 0.3.0
arquivos_relacionados: [docs/migration-report.md]
---

## Contexto
O plugin interno original (versão 0.3.11, 9 skills) e o plugin distribuível 0.2.0 (9 skills) foram tratados como equivalentes porque ambos têm nove skills. O pacote original (`Dinamize_Copilot_V2-0.3.11-v10.zip`) não está no repositório; a importação inicial (commit `f38a99c`) o registra como "sem alterações", mas só se pode comparar o que está versionado.

## Objetivo da tarefa
Verificar se todo o conhecimento do pacote 0.3.11 foi preservado na estrutura atual.

## Procedimento utilizado
Comparação entre a importação `f38a99c` e as versões posteriores na árvore de plugins (lista de arquivos e diffs de skills). Não foi possível abrir o pacote original.

## Resultado observado
Com o que está no Git, nada foi apagado do plugin. A equivalência com o pacote 0.3.11 em si **não foi verificada**.

## Erros encontrados
Nenhum erro; lacuna de evidência.

## Solução validada
Ainda não validada. Para fechar: anexar o ZIP original e comparar arquivo a arquivo (hash e diff) com a árvore atual.

## Evidências
Histórico Git do repositório (commit `f38a99c`, `docs/inventory.md` anterior) e relatório de migração.

## Riscos
Perda silenciosa de conhecimento do pacote original, se ele diferir da importação.

## Comparação com a base
`docs/migration-report.md`, seção "Pendências".
