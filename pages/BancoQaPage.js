//Page object & locators (utilizei o getByTest e o getByRole)
export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.texto = page.getByText('Banco QAFluxos bancáriosAtualizar saldo');
    this.saldoDisponivel = page.getByText('Saldo disponívelR$');
    this.adicionarSaldo = page.getByText('Adicione saldo para sua própria conta abaixo.');
    this.campoValorDeposito = page.getByRole('textbox',{ name: 'Valor do depósito'});
    this.botaoAdicionarSaldo = page.getByRole('button', {name: 'Adicionar saldo'});
    this.mensagem = page.getByText('Saldo adicionado com sucesso');
  }

//espera a página abrir depois de logado e de clicar no botão do Banco
  async abrir(){
    await this.page.getByRole('button', { name: 'Abrir menu' }).click();
    await this.page.getByRole('button', { name: 'Banco QA'}).click();
  }

  //preenche o valor desejado para o depósito
  async preencher(saldo, ) {
    await this.campoValorDeposito.fill(saldo);
  }

  //deposita o dinheiro
  async depositar() {
    await this.botaoAdicionarSaldo.click();
  }
}
