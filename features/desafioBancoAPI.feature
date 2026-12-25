#language: pt


@desafioApi
Funcionalidade: Depósito no banco QA
  Como aluno da academia
  Quero testar o depósito do banco pela API
  Para verificar o status de confirmação e mensagem de retorno

  Cenário: Depósito pela API
  Dado que faço o login pela API com o usuário do arquivo .env
  Quando deposito 100 pela API com a descrição valor do depósito 
  Então a API irá responder com status 201 
  E retorna a mensagem de "Saldo adicionado com sucesso."