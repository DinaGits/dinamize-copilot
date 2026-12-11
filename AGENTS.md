# Dinamize Copilot

- Retome pelo [estado técnico](docs/project-status.md). Consulte README, CLAUDE, arquitetura, relatório de testes e roadmap antes de ampliar a leitura.
- Para mudanças só na extensão, leia os arquivos envolvidos em chrome-extension/, content/, scripts/ e tests/. Use CLAUDE.md e o índice de conhecimento quando alterar o plugin ou treinar a operação.
- Preserve o conhecimento e as funcionalidades. Edite os JSON de origem em content/ e regenere os dados da extensão com python3 scripts/build_content.py.
- Rode python3 scripts/validate.py e npm test. Use o E2E ao mudar jornada, contexto ou canal. Registre resultados reproduzíveis no estado técnico.
- Trabalhe em branch própria. Use apenas dados fictícios nos testes. Mantenha credenciais, chaves privadas e dados de clientes fora do Git.
- Treinamento, validação das skills e homologação autenticada ficam com Claude in Chrome. Publicação externa e merge exigem aprovação.
