const {test,expect} = require('@playwright/test')
const { LoginPage } = require('../page/loginPage')

test.describe('Login Tests', ()=>{

test('TC01- Valid Login',async ({page})=> {
const loginPage=new LoginPage(page);
await loginPage.goto();
await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL('/inventory.html');

})  

test('TC02- Invalid Login',async ({page})=> {
const loginPage=new LoginPage(page);
await loginPage.goto();
await loginPage.login('standard_user','wrong_password');
await loginPage.assertErrorMessage('Username and password do not match');
})

  test('TC03 - Empty fields should show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', '');
    await loginPage.assertErrorMessage('Username is required');
  })



})
