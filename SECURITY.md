# Segurança

## Reportar um problema
Credencial exposta, dado de cliente versionado ou comportamento do agente que envia, ativa, publica ou altera algo sem aprovação: **não abra issue pública**. Avise o mantenedor da Dinamize diretamente.

## Escopo
[Política de execução](security/execution-policy.md) · [Confirmações](security/confirmation-rules.md) · [Privacidade/LGPD](security/data-privacy.md) · [Permissões](security/permissions.md)

## Garantias e limites
- `scripts/validate.py` procura segredos, e-mails, termos internos e nomes anteriores do produto; o pacote do cliente só é gerado se passar.
- O plugin opera só pela interface visível (Claude in Chrome), sem API ou console, e não escreve em repositório.
- **Limite:** instruções de plugin não são barreira técnica absoluta; ver `security/execution-policy.md`.

## Incidente
1. Interromper. 2. Verificar o estado real (envio, fluxo, publicação). 3. Avisar o cliente e o suporte. 4. Registrar em `training/records/` e em `knowledge/troubleshooting/erros-e-limitacoes.md`.
