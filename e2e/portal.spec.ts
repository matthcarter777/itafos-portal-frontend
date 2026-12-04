import { expect, test } from '@playwright/test';
const cnpjClient='11.222.333/0001-81';
const cnpjCarrier='04.252.011/0001-10';

test('navegação pública e instalação',async({page})=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{name:/Seu carregamento/})).toBeVisible();
  await page.getByRole('link',{name:/Instalar aplicativo/}).first().click();
  await expect(page.getByRole('heading',{name:'Leve o portal com você'})).toBeVisible();
});
test('parcial não passa com dados inválidos',async({page})=>{
  await page.goto('/solicitar');
  await page.getByRole('button',{name:/Continuar/}).click();
  await expect(page.getByText('Informe um CNPJ válido.')).toBeVisible();
});
test('demonstração do fluxo completo não envia ao backend nem gera protocolo',async({page})=>{
  const apiCalls:string[]=[];
  await page.route('**/api/**',async route=>{apiCalls.push(route.request().url());await route.abort();});
  await page.goto('/solicitar');
  await page.getByLabel('CNPJ do cliente').fill(cnpjClient);
  await page.getByLabel('Número do pedido').fill('6666');
  await page.getByLabel(/Quantidade desejada/).fill('10,500');
  await page.getByRole('button',{name:/Continuar/}).click();
  await page.getByLabel('Data pretendida').fill('2099-12-01');
  await page.getByLabel('E-mail de contato').fill('cliente@example.com');
  await page.getByRole('button',{name:/Continuar/}).click();
  await page.getByLabel('CNPJ da transportadora').fill(cnpjCarrier);
  await page.getByLabel('Nome do motorista').fill('Motorista Exemplo');
  await page.getByLabel('Placa do veículo').fill('ABC1D23');
  await page.getByRole('button',{name:/Continuar/}).click();
  await expect(page.getByText('Revise sua solicitação')).toBeVisible();
  await page.getByRole('button',{name:/Ver prévia/}).click();
  await expect(page.getByText('Formulário revisado')).toBeVisible();
  await expect(page.getByText(/Nenhuma solicitação foi criada e nenhum protocolo foi gerado/)).toBeVisible();
  expect(apiCalls).toEqual([]);
});
test('final de saldo adiciona e remove pedidos',async({page})=>{
  await page.goto('/solicitar');
  await page.getByRole('button',{name:/Final de saldo/}).click();
  await expect(page.getByLabel(/Quantidade desejada/)).toHaveCount(0);
  await page.getByRole('button',{name:/Adicionar pedido/}).click();
  await expect(page.getByLabel('CNPJ do cliente')).toHaveCount(2);
  await page.getByRole('button',{name:'Remover pedido 2'}).click();
  await expect(page.getByLabel('CNPJ do cliente')).toHaveCount(1);
});
test('painel demo mostra dados fictícios e impede ação de aprovar',async({page})=>{
  await page.goto('/admin/login');
  await page.getByRole('link',{name:'Explorar painel demonstrativo'}).click();
  await expect(page.getByRole('heading',{name:'Resumo operacional'})).toBeVisible();
  await page.getByRole('link',{name:'Aprovações'}).click();
  await page.getByRole('button',{name:'Visualizar análise'}).first().click();
  await expect(page.getByRole('button',{name:'Aprovar',exact:true})).toBeDisabled();
  await page.getByLabel('Simular perfil').selectOption('OPERADOR');
  await expect(page.getByText('Área reservada à Logística')).toBeVisible();
});
test('layout mobile mantém menu acessível',async({page,isMobile})=>{
  test.skip(!isMobile,'Somente mobile');
  await page.goto('/');
  await page.getByRole('button',{name:'Abrir menu'}).click();
  await expect(page.getByRole('navigation',{name:'Navegação móvel'})).toBeVisible();
});
