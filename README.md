# Portfólio de Quality Assurance | Aline Akemi Nishida

Atuo com testes funcionais, exploratórios, de regressão e de API. Uso **Playwright** no dia a dia e usei **Cypress** no estágio. Também participo da definição de critérios de aceite, escrevo cenários em BDD e documento bugs com passos de reprodução e evidências.

## Projetos para explorar

| Projeto | O que você encontra |
| --- | --- |
| [Playwright: painel de chamados](playwright-chamados/README.md) | Demonstração local com dados fictícios e três testes de interface: filtros combinados, estado vazio e restauração da lista. Veja os [testes](playwright-chamados/tests/filtro-chamados.spec.js). |
| [Testes manuais: busca no Mercado Livre](qa-portfolio-aline/testes-manuais/readme.md) | Plano de teste, três casos documentados ([CT-001](qa-portfolio-aline/testes-manuais/CT-001.md), [CT-002](qa-portfolio-aline/testes-manuais/CT-002.md), [CT-003](qa-portfolio-aline/testes-manuais/CT-003.md)) e [evidências](qa-portfolio-aline/testes-manuais/evidencias/). |
| [Testes de API: ViaCEP com Postman](qa-portfolio-aline/testes-api/readme.md) | Cenários e scripts que verificam o status HTTP, o campo `logradouro` e a UF retornada. |
| [Automação web: busca com Cypress](qa-portfolio-aline/automocao/readme.md) | Exercício de ponta a ponta que verifica se a busca por “notebook” exibe resultados. Veja o [arquivo de teste](qa-portfolio-aline/automocao/cypress/e2e/busca-mercado-livre.cy.js). |

## Como abrir o projeto Cypress

Com Node.js e npm instalados, execute os comandos a partir da raiz do repositório:

```bash
cd qa-portfolio-aline/automocao
npm ci
npx cypress open
```

O exemplo Cypress depende de um site externo. Mudanças na interface ou na disponibilidade do site podem afetar a execução.

## Mais estudos e contato

- [Cypress: do Zero à Nuvem](https://github.com/Nikemis/cypress-do-zero-a-nuvem)
- [LinkedIn](https://www.linkedin.com/in/nikemi)
