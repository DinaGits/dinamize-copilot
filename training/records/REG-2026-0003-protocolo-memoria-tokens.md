---
id: REG-2026-0003
data: 2026-12-21
tipo: otimizacao
status: pending-validation
modulo: Skills (eficiência)
funcionalidade: Carregamento do protocolo de memória do Google Drive
confianca: media
evidencia: IN
versao_do_conhecimento: 0.3.0
arquivos_relacionados: [plugins/dinamize-copilot/skills/dinamize-copilot/SKILL.md, plugins/dinamize-copilot/skills/dinamize-copilot/references/00-memoria-operacional.md]
---

## Contexto
A homologação independente da 0.2.0 apontou o protocolo de memória no Drive como maior custo fixo de contexto (cerca de 3 mil tokens estimados) carregado em toda tarefa.

## Objetivo da tarefa
Reduzir leitura desnecessária de arquivos e contexto.

## Procedimento utilizado
Na 0.3.0 o protocolo passou a ser opcional e deixou de ser leitura obrigatória das skills; o orquestrador só o cita como opção.

## Resultado observado
Mudança estrutural aplicada. O ganho real de tokens **não foi medido** (a estimativa anterior também era simulada).

## Erros encontrados
Nenhum.

## Solução validada
Ainda não validada: medir o consumo de contexto de 3 tarefas típicas antes (0.2.x) e depois (0.3.0) em sessões reais.

## Evidências
`evaluations/historico-homologacoes-0.2.md`, seção B.

## Riscos
Perder o benefício de reaproveitar playbooks do Drive para quem já usa esse protocolo (agora opt-in).

## Comparação com a base
Complementa o item "Pendentes" da homologação 0.2.0.
