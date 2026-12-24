export class ContaApi {
  constructor(request) {
    this.request = request;
  }

  async consultar(token) {
    return await this.request.get('/api/banking/account', {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async consultarSemToken() {
    return await this.request.get('/api/banking/account');
  }
  
  //adiciona saldo À conta com token
  async adicionarSaldo(token, saldo, sucesso) {
    return await this.request.post('/api/banking/deposits', {
      headers:{ Authorization: `Bearer ${token}` },
      data: { "amount": saldo, "description": sucesso }
    });
  }
}
