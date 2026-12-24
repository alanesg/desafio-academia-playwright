import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';

//Faz o login pela API utilizando os métodos do arquivo UsuariosAPI
Given('que faço o login pela API com o usuário do arquivo .env', async ({request, ctx}) =>{
    const usuariosApi = new UsuariosApi(request);
    ctx.resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
    ctx.corpo = await ctx.resposta.json();
    ctx.token = ctx.corpo.accessToken;
});

//Vai depositar e me retornar uma mensagem
When('deposito 100 pela API com a descrição valor do depósito', async ({request, ctx}) => {
    const contaApi = new ContaApi(request);
    ctx.resposta = await contaApi.adicionarSaldo(ctx.token, 100, "valor do depósito");
    ctx.corpo = await ctx.resposta.json();
});

Then('a API irá responder com status {int}', async ({ ctx }, status) => {
  expect(ctx.resposta.status()).toBe(status);
});

Then('retorna a mensagem de {string}', async ({ ctx }, mensagem) => {
  expect(ctx.corpo.message).toBe(mensagem);
});