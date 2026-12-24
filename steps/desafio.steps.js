import { When } from '../support/bdd.js';
import { BancoQaPage } from '../pages/BancoQaPage.js';

When('abro o Banco QA deposito 100 com descrição depósito teste via tela', async({ page }) =>{
     const bancoQaPage = new BancoQaPage(page);
     await bancoQaPage.abrir();
     await bancoQaPage.preencher('100', 'depósito teste via tela');
     await bancoQaPage.depositar();
})
