export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.texto = page.getByText('Banco QAFluxos bancáriosAtualizar saldo');
    this.saldo = page.getByText('Saldo disponívelR$');
    this.limiteCredito = getByText('Limite de créditoR$');
    this.mensagem = page.getByText('Adicione saldo para sua pró');
  }
}
