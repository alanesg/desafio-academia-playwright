export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.titulo = page.getByRole('heading', { name: 'Fluxos bancários' })
    this.saldo = page.getByText('Saldo disponívelR$');
    this.adicionarSaldo = getByRole('heading', { name: 'Adicionar saldo' });
    this.campoAdicionarSaldo = getByText('Valor do depósito');
    this.botaoAdicionar = getByTestId('deposit-submit')
    this.mensagem = page.getByText('Saldo adicionado com sucesso');
  }
}
