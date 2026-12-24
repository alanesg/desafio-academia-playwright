//Page object & locators (utilizei o getByTest e o getByRole)
export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.texto = page.getByText('Banco QAFluxos bancáriosAtualizar saldo');
    this.saldoDisponivel = page.getByText('Saldo disponívelR$');
    this.adicionarSaldo = page.getByText('paragraph', {name: 'Adicione saldo para sua própria conta abaixo.'});
    this.campoValorDeposito = page.getByText('text',{ name: 'Valor do depósito'});
    this.botaoAdicionarSaldo = page.getByRole('button', {name: 'Adicionar saldo'});
    this.mensagem = page.getByText('Saldo adicionado com sucesso');
  }

  async preencher(saldo, mensagem) {
    await this.campoValorDeposito.fill(saldo);
    await this.mensagem.fill(mensagem);
  }

  async depositar() {
    await this.botaoAdicionarSaldo.click()
  }
}
