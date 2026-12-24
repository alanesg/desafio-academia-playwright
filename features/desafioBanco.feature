#language: pt
//TESTAR PELA TELA!!

@desafio
Funcionalidade: Depósito no banco QA
  Como aluno da academia
  Quero testar o depósito do banco pela tela
  Para verificar a mensagem de confirmação do depósito

  Cenário: Depositar pela tela
  Dado que acesso a plataforma
  E faço login com o meu usuário do arquivo .env
  Quando abro o Banco QA e deposito 100 com descrição depósito teste via tela
  Então vejo a mensagem "Saldo adicionado com sucesso."