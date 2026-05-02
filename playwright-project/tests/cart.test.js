const { test, expect } = require('@playwright/test');
const { LoginPage }    = require('../page/loginPage');
const { ProductPage }  = require('../page/ProductPage');
const { CartPage }     = require('../page/CartPage');

test.describe('Cart Tests', () => {

  test('TC04 - Add product to cart should update cart count', async ({ page }) => {
    const loginPage   = new LoginPage(page);
    const productPage = new ProductPage(page);

    // Step 1: go to site and login using standard_user / secret_sauce
    // YOUR CODE HERE
    await loginPage.goto();
    await loginPage.login('standard_user','secret_sauce');



    // Step 2: add backpack to cart
    // YOUR CODE HERE
    await productPage.addBackpackToCart();

    // Step 3: assert cart badge shows "1"
    const count = await productPage.getCartCount();
    expect(count).toBe('1');
  });

  test('TC05 - Cart should contain the added product', async ({ page }) => {
    const loginPage   = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage    = new CartPage(page);

    // Step 1: login
    // YOUR CODE HERE
      await loginPage.goto();
    await loginPage.login('standard_user','secret_sauce');

    // Step 2: add backpack to cart and go to cart
    // YOUR CODE HERE
    await productPage.addBackpackToCart();
    await productPage.goToCart();

    // Step 3: assert "Sauce Labs Backpack" is in the cart
    // YOUR CODE HERE
    await cartPage.assertItemInCart('Sauce Labs Backpack');
  });

});