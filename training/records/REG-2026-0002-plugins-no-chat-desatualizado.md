---
id: REG-2026-0002
data: 2026-12-21
tipo: desatualizado
status: pending-validation
modulo: Distribuição (compatibilidade com o Claude)
funcionalidade: Uso de plugins no Chat do claude.ai
confianca: media
evidencia: DO
versao_do_conhecimento: 0.3.0
arquivos_relacionados: [docs/compatibility.md, docs/technical-limitations.md]
---

## Contexto
A limitação T14 (11/12/2026) dizia que, segundo a documentação do Cowork, plugins não eram usados no Chat do claude.ai.

## Objetivo da tarefa
Reavaliar a compatibilidade durante a reestruturação.

## Procedimento utilizado
Leitura da documentação oficial atual de plugins (claude.com/docs/plugins/overview e platform-support), em 21/12/2026.

## Resultado observado
A documentação atual lista Skills como carregadas em Chat, Cowork e Claude Code, e diz que um plugin instalado na conta aparece nas três superfícies.

## Erros encontrados
Nenhum.

## Solução validada
Texto da limitação T14 marcado como desatualizado em `docs/technical-limitations.md`. Falta confirmar na prática com uma conta de cliente real (instalar o plugin e usar no Chat).

## Evidências
Documentação oficial (data da consulta: 21/12/2026).

## Riscos
Prometer a um cliente um comportamento só documentado, não testado.

## Comparação com a base
Substitui T14 em `docs/technical-limitations.md`.
