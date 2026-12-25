# Academia de Automação: Playwright + Cucumber

## Objetivo
criar testes e cenários, analisar e validar os testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Estrutura das pastas 
1. support/  `(Guarda a base dos testes)`
 - bdd.js
 - dados.js

2. pages/ `(páginas que guardam construtores e métodos)`
 - BancoQaPage.js *
 - CadastroPage.js
 - HomePage.js
 - LoginPage.js

3. features/  `(Guardam os cenários de gherkin)`
 - acesso.feature
 - api.feature
 - cadastro.feature
 - desafioBanco.feature *
 - desafioBancoApi.feature * 
 - front-api.feature
 - login.feature

4. steps/ `(executam as frases criadas nas features)`
- acesso.steps.js
- api.steps.js
- cadastro.steps.js
- comum.steps.js
- desafio.steps.js * 
- desafioApi.steps.js * 
- login.steps.js

5. api/ `(Automatização/conexão)`
- ContaApi.js
- UsuariosApi.js

## Locators utilizados 
- GetByText `texto visível`
- GetByRole `papel e nome`

## Resumo da minha análise de automatização da tela Banco QA 
1. primeiro decidi criar uma page específica chamada `BancoQaPage.js` para guardar os construtores e métodos que eu utilizaria;
2. Criei features, ou seja, cenários em gherkin compatíveis com o teste;
3. Criei dois steps `desafio.steps.js`e `desafioApi.steps.js` para executar o gherkin das features

- Minha análise: `passed --> o usuário consegue fazer o depósito tanto pela tela quanto pela API. A API devolve um status de 201 (valor esperado) e retorna uma mensagem positiva e esperada de "Saldo adicionado com sucesso." `

* NÃO FOI UTILIZADO LOCATORS DO TIPO: GetByTestId

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. Rode os testes: `npm test`
5. Veja o relatório: `npm run report`

Para ver o navegador abrindo: `npm run test:headed`
Para rodar só uma tag: `npm test -- --grep "@login"`


