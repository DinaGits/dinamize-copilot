# Repique por não abertura

**Status:** ordem de montagem validada na interface (VP, 10/12/2026); disparo completo ainda PE.

## Ordem obrigatória
1. Criar e **agendar** o envio original (não enviar agora) — exige aprovação.
2. Criar fluxo Crie do zero → **Comportamento do contato** → **Não visualizaram** → "Um envio pontual específico (Não enviados)" → selecionar o original agendado.
3. Definir espera (ex.: 48 h) e tarefa **Enviar e-mail** com novo assunto.
4. **Pausar automação → Salvar automação**; pedir aprovação para ativar antes do horário do original.

## Por quê
Envios já disparados não aparecem na lista de "Não visualizaram" (aparecem só em "Visualizaram"). Se o original já saiu, alternativa: segmentação "Não visualizaram" um envio específico (aba comportamento) + envio pontual manual de repique [VP para a tela; PE para o resultado].

## Pendências
Confirmar como a espera é configurada após o gatilho, comportamento ao reagendar/cancelar o original e se contatos descadastrados são excluídos automaticamente.
