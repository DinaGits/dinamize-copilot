# Limitações técnicas (atualizado em 21/12/2026)

| # | Limitação | Situação | Alternativa / o que destrava |
|---|---|---|---|
| T1 | A assinatura do Claude não é credencial de API | Vigente | O cliente usa a própria conta; não há backend |
| T5 | Seletores CSS estáveis da Dinamize não mapeados | Vigente | O Claude opera pelo texto visível; mapear em treinamento |
| T6 | Atendo, CRM de Vendas e Service não mapeados; pop-up Roleta sem procedimento validado | Vigente | Sessões de treino dedicadas |
| T7 | Plugin nasceu para o CS interno | Resolvido em 0.3.0 | Memória Drive opcional; persona removida; pacote sanitizado |
| T8 | Nada homologado em conta real de cliente | Vigente | Piloto com 1–3 clientes |
| T9 | Conta GitHub pessoal, sem organização | Vigente | Transferir para organização Dinamize |
| T11 | Plano Free | Atualizado | Plugins exigem plano pago (documentação oficial) |
| T13 | Plugin por ZIP não se atualiza sozinho; atualização só quando a versão sobe | Vigente | Marketplace + "Verificar atualizações"; ver `docs/atualizacao-cliente.md` |
| T14 | "Plugins não funcionam no Chat" | **[DESATUALIZADO em 21/12/2026]** A documentação atual diz que skills carregam no Chat, Cowork e Claude Code | Confirmar em piloto (REG-2026-0002) |
| T15 | Telas reais da Dinamize nem sempre percorridas (login de teste) | Vigente | Sessão de treino logada |
| T17 | Repositório-fonte público, não privado como o desenho previa | **Novo** | Decisão do dono; privado não apaga o histórico |
| T18 | Sincronização de organização exige repositório privado | **Novo** (DO) | Manual para repositório público |
| T19 | Pacote original 0.3.11 ausente do repositório | **Novo** | REG-2026-0001; localizar e comparar |
| T20 | Instruções do plugin não são barreira técnica absoluta | **Novo** | Aprovação explícita + controles do Claude in Chrome |

**Obsoletos (extensão removida em 0.3.0):** T2–T4, T10, T12, T16 (canal assinado, Chrome Web Store, conteúdo da extensão, chave do canal). Preservados no histórico do Git.
