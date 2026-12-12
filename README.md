# Rota Financeira · Lisboa em cinco noites

**[Abrir o chat de demonstração](https://raw.githack.com/VinnyFigTerminal/dio-rota-financeira-mcp/main/index.html)** · Se o visualizador raw.githack exibir o aviso de conteúdo externo, selecione **Open the page**.

Na página de uma agência de viagens, a pessoa já escolheu Lisboa. Antes de reservar, quer saber quanto sobraria após pagar a dívida do cartão e comprar o pacote. O chat faz essa conta sem sair da página.

> **Etapa 1 · Dados fictícios.** A interface usa regras locais em JavaScript. Não há login, modelo remoto, movimentação de dinheiro ou acesso bancário. A demonstração pública carrega o HTML diretamente do repositório por um serviço de pré-visualização.

## Experimente

1. Selecione **Qual é meu saldo?** para comparar a conta corrente e a dívida.
2. Digite **Quanto gastei em transporte no cartão?** O resultado é US$ 45,00 ou R$ 225,00.
3. Clique em **Simular**. Com o preço inicial de R$ 4.800, sobram R$ 50. Troque o preço no campo do pacote para R$ 5.000 e simule outra vez. Faltam R$ 150.

A melhoria escolhida combina conversão em reais com um preço editável. O câmbio ilustrativo é fixo em **US$ 1 = R$ 5,00**. O cálculo exclui impostos, tarifas e despesas futuras.

## Origem e leitura dos dados

Os dez lançamentos, os saldos e o preço inicial foram criados para a demonstração em [index.html](index.html). Não são uma exportação da Plaid. A amostra cobre 1 a 12 de dezembro de 2026. Os saldos representam a posição final, portanto as compras passadas não são subtraídas outra vez.

| Posição | USD | BRL |
| --- | ---: | ---: |
| Disponível na corrente | 1.250 | 6.250 |
| Dívida do cartão | 280 | 1.400 |
| Restante após reservar o valor da dívida | 970 | 4.850 |

A função `answer` identifica palavras da pergunta e filtra os lançamentos por conta e categoria. Seguindo a [convenção da Plaid](https://plaid.com/docs/api/products/transactions/), valores positivos em transações representam saídas e negativos representam entradas. Na tela do extrato, o sinal é invertido para exibir despesas com menos. O saldo positivo do cartão indica dívida.

| Saídas | Corrente (USD) | Cartão (USD) | Total (BRL) |
| --- | ---: | ---: | ---: |
| Hospedagem | 0 | 160 | 800 |
| Mercado | 140 | 0 | 700 |
| Alimentação | 45 | 75 | 600 |
| Transporte | 15 | 45 | 300 |
| **Total** | **200** | **280** | **2.400** |

**Três padrões observados.** Hospedagem lidera com uma única compra de US$ 160. Transporte aparece em três dias e tem média de US$ 20. O cartão concentra 58,3% das saídas. O salário de US$ 1.800 fica fora da soma de gastos.

## Laboratório MCP no Windows

O roteiro a seguir descreve a integração opcional para reproduzir o exercício em um cliente de IA. Os servidores não foram executados nesta demonstração. A configuração do cliente MCP é independente do site.

### Pluggy · documentação

1. Nas configurações MCP, adicione um servidor chamado `pluggy` com transporte Streamable HTTP, URL `https://mcp.pluggy.ai/mcp` e sem chave, conforme o enunciado.
2. Confira a conexão em `/mcp` se o cliente oferecer esse comando. Peça “Explique um Item e mostre as referências da Pluggy”.
3. Confira o [ciclo de vida do Item](https://docs.pluggy.ai/en/docs/connections/item-lifecycle). Um Item representa uma conexão com uma instituição por meio de um conector. Uma única conexão pode reunir várias contas.

### Plaid · banco de teste

1. Instale o [uv](https://docs.astral.sh/uv/getting-started/installation/) com `winget install --id=astral-sh.uv -e`. Reabra o PowerShell e execute `(Get-Command uvx).Source`.
2. No painel da Plaid, abra Developers → Keys. Use somente o Client ID e o secret do Sandbox. Configure `PLAID_CLIENT_ID` e `PLAID_SECRET` no ambiente privado do cliente MCP. Mantenha credenciais fora do site, do Git e das capturas.
3. Adicione o servidor `plaid` com transporte STDIO. Use o caminho absoluto retornado para o uvx como comando e `mcp-server-plaid` como argumento. Confira a [documentação da versão instalada](https://pypi.org/project/mcp-server-plaid/). Se ela exigir as opções `--client-id` e `--secret`, use a interpolação segura do cliente para fornecer as variáveis. Não presuma que o cliente expande variáveis automaticamente.
4. Confira as ferramentas disponíveis. Peça “Crie um Item no Sandbox, consulte contas e saldos e liste as transações disponíveis. Agrupe as saídas por categoria e conta. Apresente três padrões com os cálculos e omita identificadores e tokens”.
5. Compare os totais com o extrato retornado pelo Sandbox. Os números podem diferir da amostra local. O Sandbox não representa o Open Finance brasileiro. Uma integração real exigiria consentimento e um backend seguro.

## Especificação para reprodução no Lovable

A implementação foi feita diretamente em HTML, CSS e JavaScript. O texto abaixo permite reproduzir a proposta no modo chat do Lovable.

> **Objetivo** — Crie o Rota Financeira para VinnyFigTerminal, uma agência fictícia que oferece cinco noites em Lisboa. Comece perguntando sobre ambiguidades antes de gerar código.
>
> **Requisitos** — Mostre o aviso de dados fictícios, a corrente, a dívida, um extrato e um chat em português. Use somente dados locais. Permita filtrar gastos por conta e categoria, consultar três padrões e editar o preço em reais. Exiba a taxa fixa e não solicite dados pessoais.
>
> **Aceite** — Dada uma conta de US$ 1.250 e uma dívida de US$ 280, quando a taxa for R$ 5 por dólar e o pacote custar R$ 4.800, então mostre sobra de R$ 50. Ao reiniciar, restaure o preço e limpe o histórico.

**Ajustes na implementação** — O cartão ganhou uma linha própria para evitar somá-lo ao disponível. O chat indica o período do extrato e o simulador mostra tanto sobra quanto falta. O preço usado é sempre o do campo editável.

## Execução e verificação

Baixe o [HTML](index.html) e abra no navegador para usar offline. Com Node.js na raiz do projeto, execute `node test.cjs`. Os [testes](test.cjs) verificam dois totais e onze respostas. No navegador, foram conferidos os botões **3 padrões de gasto** e **Simular**.
