// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Área Forms', () => {
test.beforeEach(async({ page }) =>{

    await page.goto('https://www.playwrightautomation.com/practice.html');
})

test.afterAll(async() =>{

console.log('Fim dos testes');
})


test('testando formulario ', async({ page }) =>{

  //1 formulario - Text inputs
  const Nome = page.getByPlaceholder('Enter your name');
  await Nome.fill( 'João');
  await expect(Nome).toHaveValue('João')

  await page.getByPlaceholder('Enter your email').fill('Joaogmail.com');
  const avisoEmail = page.locator('#text-inputs-status')


  await page.getByPlaceholder('Enter your address').fill('Avenida Brasil, 225');

  const botao = page.getByRole('button', {name:'Submit'})
  if(await botao.isVisible()){
    await botao.click();
  }

    await expect(avisoEmail).toHaveText('invalid');
  

    // 2 formulario Radio buttons

    const Gender = page.getByRole('radio', {name:'Female'});
    await Gender.click();

    //3 formulario checkBoxes
    
    await page.locator('#day-select-all').check();
    await page.getByLabel('Monday').uncheck();
    await page.getByLabel('Friday').uncheck();

    await expect(page.getByLabel('Tuesday')).toBeChecked();

    // 4 Toggle switchs
    await page.locator('#toggle-email-alerts').click();

    //5 Multi Selects
    const SelecionarOpcao = page.locator('#colors');
    await SelecionarOpcao.selectOption('nike');

    await expect(SelecionarOpcao).toHaveValue('nike');

    //6 Tooltip 
    const botaoDelivery = page.locator('#tooltip-trigger');
    await botaoDelivery.hover();
    const estadoBotao = page.locator('#tooltip-state');
    await expect(estadoBotao).toHaveText('visible')


});
})

test.describe('Área Logada (Perfil)', () => {

  test('testando Tabela ', async({ page }) =>{

    await page.goto('https://www.playwrightautomation.com/practice.html#section-table-static');

    await expect(page).toHaveURL('https://www.playwrightautomation.com/practice.html#section-table-static');

  const tabela = page.locator('#section-table-static table');

    // 2 - Verificar se a tabela está visível
    await expect(tabela).toBeVisible();

    await expect(tabela).toContainText('USA');

    // 4 - Localizar a linha referente aos EUA
    const linhaUSA = tabela.locator('tr').filter({
      hasText: 'USA'
    });

    // 5 - Verificar o total de medalhas
    await expect(linhaUSA).toContainText('22');    

});
})

test.describe('Área Alertas', () => {

  test('testando alertas ', async({ page }) =>{

    await page.goto('https://www.playwrightautomation.com/practice.html#section-alerts');

    await expect(page).toHaveURL('https://www.playwrightautomation.com/practice.html#section-alerts');

    const alertaSimples = page.getByRole('button', { name: 'Simple Alert' });


    // Configura o tratamento antes do clique
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toContain('I am an alert box!'); // Valida o texto do popup
      await dialog.accept();
    });

    await alertaSimples.click();

             
    const confirmacaoAlerta = page.getByRole('button',{name:'Confirmation Alert'});

       page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Press a button!');
      expect(dialog.message()).toBeTruthy(); // Garante que há uma mensagem
      await dialog.accept();
    }); 

    await confirmacaoAlerta.click();

  });
   

});

