#language: pt

@desafio
Funcionalidade: Login na plataforma Banco QA
  Como aluno da academia
  Quero entrar na plataforma com o meu usuário
  Para praticar automação de testes

  Contexto:
    Dado que acesso a plataforma do Banco QA

    Cenário: Adicionar saldo
    Quando adiciono o valor de R$ {int} pela tela
    Então vejo a mensagem "Saldo adicionado com sucesso."

   
    Cenário: Adicionar saldo pela API
    Quando adiciono o  valor de R$ {int} pela API
    Então vejo a mensagem "Saldo adicionado com sucesso."

