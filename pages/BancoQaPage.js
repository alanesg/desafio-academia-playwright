//Page object & locators (utilizei o getByTest e o getByRole)
export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.texto = page.getByText('Banco QAFluxos bancáriosAtualizar saldo');
    this.saldo = page.getByText('Saldo disponívelR$');
    this.adicionarSaldo = page.getByRole('heading', { name: 'Adicionar saldo' });
    this.campoAdicionar = page.getByText('Valor do depósito');
    this.botaoDeposito = page.getByRole('button', {name: 'Adicionar saldo'});
    this.mensagem = page.getByText('Saldo adicionado com sucesso');
  }

  async preencher(saldo, texto) {
    await this.saldo.fill(saldo);
    await this.campoAdicionar.fill(texto);
  }

  async depositar() {
    await this.botaoDeposito.click()
  }
}
