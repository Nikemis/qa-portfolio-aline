# Playwright | Filtros em um painel de chamados

Projeto de demonstração de testes de interface. O painel abre de um arquivo local, com dados fictícios. Não depende de contas, APIs externas ou do ambiente de trabalho.

## O que os testes cobrem

| Cenário | Resultado esperado |
| --- | --- |
| Combinar busca por texto e status | Apenas o chamado correspondente é exibido. |
| Combinar filtros sem resultado | A lista fica vazia e a mensagem explica o que aconteceu. |
| Limpar filtros | A lista original volta e o foco retorna ao campo de busca. |

[Testes Playwright](tests/filtro-chamados.spec.js) · [Página HTML de demonstração](fixtures/chamados.html)

## Como executar

Com Node.js e npm, entre nesta pasta e execute:

```bash
npm ci
npx playwright install chromium
npm test
```

O teste localiza os controles por papel e nome acessíveis e usa asserções que aguardam o estado esperado, sem pausas com tempo fixo.
