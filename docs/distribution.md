# Distribuição e atualização para clientes (etapa 2)

Atualizado em 11/12/2026. Objetivo: um cliente externo, com a **própria conta Claude** e **sem acesso ao GitHub privado**, instala e atualiza a extensão e o plugin.

## Decisão

| Opção avaliada | Resultado |
|---|---|
| Dar acesso ao repositório privado | Descartada: expõe conhecimento interno e exige conta GitHub do cliente. |
| Token do GitHub na extensão | Proibida: credencial distribuída. |
| Serviço intermediário próprio (API/servidor) | Desnecessária agora: custo e manutenção. Fica para quando houver controle por cliente (licença, conta). |
| Marketplace oficial da Anthropic | Possível depois (envio para revisão em claude.ai/settings/plugins/submit). Não controla o ritmo das atualizações. |
| **Repositório público só com o conteúdo do cliente + GitHub Pages** | **Escolhida.** Gratuita, versionada, sem credenciais, e o mesmo repositório serve de marketplace do Claude. |
| Chrome Web Store (não listada) | Recomendada para a extensão: instalação em 1 clique e atualização automática. Taxa única de US$ 5 da conta de desenvolvedor. **Depende de autorização.** |

## Arquitetura

```mermaid
flowchart LR
  subgraph Privado["Repositório privado DinaGits/dinamize-copilot"]
    K[plugins/dinamize\nconhecimento completo] --> S[scripts/clientpkg.py\nsanitização + exclusões]
    C[content/*.json + VERSION] --> B
    S --> B[scripts/build_channel.py\nassina com chave privada]
  end
  B -->|publica| P
  subgraph Publico["Repositório público DinaGits/dinamize-copilot-dist (GitHub Pages)"]
    P[stable.json assinado\ncontent/versão/*.json\ndownloads/*.zip\n.claude-plugin + plugins/dinamize-copilot\nindex.html]
  end
  P -->|marketplace| CL[Claude do cliente\nPersonalizar → Plugins]
  P -->|stable.json + JSON| EX[Extensão Dinamize Copilot\nverifica assinatura e SHA-256]
  P -->|página| CLI[Cliente instala]
```

- O repositório principal **continua privado**. O canal público recebe apenas o resultado de `clientpkg.py`: sem `TRAINING_LOG`, sem backlog, sem nomes de clientes, contas ou pessoas internas (`distribution/sanitize-cliente.json`, verificado por `scripts/validate.py` e pelo próprio `build_channel.py`).
- **Atenção:** tudo que vai para o canal fica público na internet, inclusive o conhecimento do plugin do cliente. É a mesma exposição do zip enviado a clientes. Se o conhecimento precisar ficar restrito por cliente, a próxima etapa é um serviço intermediário com autenticação (ver `docs/costs.md`).

## Mecanismo de atualização

### Extensão (conteúdo: telas, comandos e guias)
1. O painel consulta `stable.json` ao abrir, no máximo a cada 12 h (o cliente pode desligar), ou pelo botão **Verificar agora**.
2. Verifica a **assinatura ECDSA P-256** do manifesto com a chave **pública** embutida (`content/content-config.json`). Assinatura inválida → recusa.
3. Baixa cada JSON **do mesmo host** do canal e confere o **SHA-256 assinado**. Arquivo de outro host ou hash diferente → recusa.
4. Valida a estrutura (telas, regex, comandos, níveis, confirmação de nível 4, guias). Conteúdo quebrado → recusa.
5. Ativa a versão nova e **guarda a anterior**. **Voltar versão anterior** restaura a anterior (ou a embutida).
6. Só dados JSON são baixados. Nenhum código remoto (Manifest V3). Conteúdo exibido com `textContent`.

### Extensão (código)
- Pela Chrome Web Store: atualização automática pelo Chrome.
- Pelo arquivo (modo desenvolvedor): o canal informa a versão nova e o painel avisa; o cliente baixa o zip novo na página de instalação e clica em **Recarregar** em `chrome://extensions`.

### Plugin no Claude (funcionamento real)
Atualizar o GitHub **não** atualiza sozinho um plugin já instalado.

| Como o plugin foi instalado | Como recebe a versão nova |
|---|---|
| Marketplace `DinaGits/dinamize-copilot-dist` (Cowork/Claude Desktop, "Adicionar marketplace") | O cliente clica em **Atualizar** no marketplace; o Claude também verifica atualizações do marketplace de origem (documentação oficial). |
| Arquivo zip ("Enviar plugin") | Manual: enviar o zip novo. A extensão avisa quando há versão nova. |
| Organização Team/Enterprise (admin) | Admin sincroniza pelo GitHub ou envia o zip; "Required" instala para todos. |
| Claude Code | `/plugin marketplace add DinaGits/dinamize-copilot-dist` e `/plugin marketplace update`. |

Avisos de versão:
- O canal publica `plugin.version` e `plugin.minVersion`. A extensão mostra **"Nova versão do plugin"** até o cliente clicar em **Já atualizei**.
- Cada pedido preparado pela extensão leva `Versão mínima do plugin: X`. A skill `dinamize-nexos-jr` conhece a versão instalada e avisa o usuário se estiver desatualizada.

### Rollback
- Cliente: botão **Voltar versão anterior** (conteúdo da extensão).
- Dinamize: publicar no canal uma versão **nova** com o conteúdo corrigido (a extensão só aceita versão maior). As versões antigas de `content/` e `downloads/` continuam no canal. No marketplace, `git revert` no repositório público e o cliente clica em Atualizar.

## Como publicar uma versão (mantenedor)
1. Mesclar o PR aprovado em `main` (CI verde).
2. Subir versões: `plugins/dinamize/.claude-plugin/plugin.json`, `chrome-extension/manifest.json`, linha de versão em `skills/dinamize-nexos-jr/SKILL.md` e `content/VERSION` (só o conteúdo pode subir sozinho).
3. Gerar o canal com a chave privada (fora do repositório): `python3 scripts/build_channel.py --out ../dinamize-copilot-dist --key ~/chaves/dinamize-canal-assinatura.pem --notes "o que mudou"`. Se o segredo `DZ_CHANNEL_SIGNING_KEY` estiver configurado no GitHub, o workflow Release anexa `dinamize-copilot-canal.zip` ao rascunho.
4. Conferir e publicar no repositório público (`git add -A && git commit && git push`). O GitHub Pages atualiza em ~1 minuto.
5. Publicar o rascunho da release no repositório privado.

## Conteúdo validado antes de chegar ao cliente
- Só entra no canal o que está em `main` (PR revisado + CI).
- `content/` passa por `validate.py` (estrutura, níveis, confirmação) e a extensão valida de novo antes de usar.
- O pacote do cliente passa pela sanitização e pela verificação de termos internos.
- Conhecimento marcado `IN`/`PE` continua sinalizado como não validado dentro do plugin.
