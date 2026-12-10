# Segurança

## Reportar um problema
Encontrou credencial exposta, dado de cliente versionado, comportamento do agente que dispara ou altera algo sem aprovação, ou falha na extensão? **Não abra issue pública.** Avise o mantenedor (Vinicius Alves — CS/Onboarding Dinamize) por canal interno e, se houver dado exposto, remova o acesso antes de qualquer outra ação.

## Escopo de proteção
- Política de execução do agente (4 níveis): [security/execution-policy.md](security/execution-policy.md)
- Regras de confirmação: [security/confirmation-rules.md](security/confirmation-rules.md)
- Privacidade e LGPD: [security/data-privacy.md](security/data-privacy.md)
- Permissões: [security/permissions.md](security/permissions.md)

## Garantias técnicas atuais
- Nenhum segredo, token ou cookie no repositório; `scripts/validate.py` falha se encontrar padrões de segredo ou e-mail no conteúdo distribuível.
- A extensão não executa código remoto (MV3), não tem permissão para todos os sites e não envia dados para servidores.
- O plugin opera só pela interface visível (Claude in Chrome), nunca por API ou console.

## Incidente
1. Interromper a operação. 2. Verificar o estado real (envio, fluxo, publicação). 3. Avisar o cliente e o CS. 4. Registrar em `plugins/dinamize/knowledge/erros-e-limitacoes.md` e corrigir a regra que falhou.
