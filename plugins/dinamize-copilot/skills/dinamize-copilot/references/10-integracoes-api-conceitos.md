# 10 — Integrações e arquitetura conceitual da API

## 1. Restrição absoluta da primeira fase
A documentação da API é material de treinamento, não ferramenta de execução. A skill não faz chamadas HTTP, nem usa token, Postman, cURL, console ou endpoints internos. Não extrair dados por rede. Todo trabalho operacional ocorre pela interface autenticada. A documentação principal [D14] retornou apenas uma tela de carregamento; os tutoriais auxiliares [D15, D16, D24] sustentam um mapa conceitual parcial. Não declarar inventário completo de endpoints ou schema interno.

## 2. O que os tutoriais ensinam sobre o sistema
| Conceito | Entendimento útil à operação | Evidência |
|---|---|---|
| Conta/cliente | Contexto no qual entidades e autorizações fazem sentido | Tutoriais de integração e identificação de conta |
| Usuário | Identidade com permissões; API pode exigir acesso específico | Índice de tutoriais e criação de usuário |
| Lista de contatos | Contexto para dados e campos; envios e filtros dependem da lista | Exemplo de importação/envio |
| Contato | Registro que pode ser cadastrado/atualizado; processamento unitário ou lote | Tutoriais de integração |
| Campo | Define a informação armazenada e o tipo de dado | Help de campos |
| Marcador | Categoria multivalorada; tutorial de parceiro identifica campo reservado cmp4 | Tutorial de aplicativo |
| Filtro | Entidade nomeada que define seleção do público | Exemplo de envio com filtro |
| Mensagem | Conteúdo que pode ser referenciado em uma ação de envio | Exemplo de importação/envio |
| Campanha | Agrupamento que relaciona envios | Tutorial de envio e índice de API |
| Envio/ação | Combina lista, filtro, conteúdo, assunto, remetente e programação | Exemplo de envio |
| Histórico de atividade | Registro de comportamento relacionado ao contato/envio | Índice de API |

Este mapa é uma interpretação operacional dos exemplos, não modelo físico de banco. Não inferir cardinalidade, persistência, isolamento interno, deduplicação, status HTTP, limites, paginação, fórmula de temperatura ou estrutura dos fluxos que não tenham sido demonstrados.

## 3. Dependências lógicas
```text
Conta e usuário autorizado
  └── contexto de lista
      ├── contatos, atributos, marcadores
      ├── filtro (regra de seleção)
      └── envio (referencia público e conteúdo)
          ├── campanha opcional
          └── atividades do envio/contatos
              └── possível fonte para automações (a confirmar na UI)
```
O tutorial de exemplo [D24] separa identificadores de lista, filtro, mensagem e campanha. Para o operador, isso significa que nome de um modelo não substitui a identidade do envio, e que segmentação de uma lista pode não estar disponível em outra. Ao montar o piloto, persista filtro antes do envio, e persista o envio antes de tentar vinculá-lo ao fluxo. Não usar o identificador de campanha quando o requisito é um envio individual. Não usar APIs para consultar esses identificadores; se a UI mostrar um identificador ou link autorizado, registre apenas o necessário.

## 4. Cadastro, atualização e importação
Os exemplos distinguem inclusão/atualização individual e importação de arquivo em lote [D16]. Para o operador, uma importação pode ter impacto em muitos contatos e acionar automações. Verificar mapeamento, política de atualização, consentimento e duplicidades. Não assumir que e-mail é chave global para todos os contextos ou que campos vazios são sempre descartados. Não deduzir comportamento de atualização sem conferir a UI.

## 5. Webhook de entrada — processo conceitual
Webhook comunica eventos entre sistemas. Os tutoriais de AppMax, Eduzz, WooCommerce e Kiwify mostram cadastro de webhook, associação de evento, relacionamento de campos e uso de e-mail para identificação nos cenários exemplificados [D25–D28]. Não generalizar requisitos a todos os tipos de integração sem confirmação.

Roteiro de trabalho no navegador, apenas quando autorizado: localizar Canais → Webhooks; verificar se já existe endpoint para a integração; identificar plataforma e evento; conferir lista e tipo de dado; preparar nome e mapeamento; revisar origem, destino, consentimento e atualização; verificar se salvar também ativa; obter aprovação antes de ativação e configuração de sistema externo; testar evento autorizado em homologação; conferir contato/campos/marcador criados ou atualizados e evitar duplicidade. Não expor URL privada, tokens ou payload com dados pessoais. Se a integração externa exigir acesso que o usuário não concedeu, não tentar contornar.

## 6. Outros tipos de integração
A área de conhecimento contempla integrações, scripts de site e aplicativos. Para cada conector, documente sistema de origem, direção dos dados, evento, autenticação, campos, identidade do contato, atualização, latência, erros, duplicidade, permissões e testes. Integração de catálogo, compras, ERP ou CRM pode variar por plano e plataforma. Se não houver documentação ou opção na UI, registrar como não homologada. Não afirmar que qualquer plataforma de ecommerce é compatível sem evidência.

## 7. Perguntas pendentes para Produto/Desenvolvimento
- Como o filtro de temperatura é avaliado e quando sua classificação muda?
- Quando o público de envio agendado é materializado: criação, agendamento, processamento ou outra fase?
- Qual entidade visível é usada pelo fluxo para identificar um envio específico? É possível selecioná-lo antes do disparo?
- Como o sistema diferencia tentativa, entrega, abertura registrada e supressão? Qual referência de tempo é usada para espera?
- Existem condições de não abertura, entradas únicas por envio e reentrada, com quais limitações?
- O que acontece se o envio agendado for editado/cancelado depois de vinculado ao fluxo?
- Quais operações de salvar disparam efeitos externos imediatamente?
- Existe ambiente de homologação com dados sintéticos e envio controlado?

Essas respostas são necessárias para substituir hipóteses por regras confiáveis. A API pode ajudar a compreender semântica, mas não substitui a verificação de UI e a confirmação de Produto.
