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
  
  //adiciona saldo À conta
  async adicionarSaldo() {
    return await this.request.post('/api/banking/deposits', {
      data: { "amount": 100, "description": 'sucesso' }
    });
  }
}
