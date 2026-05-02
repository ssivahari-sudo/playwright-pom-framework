const { test, expect }      = require('@playwright/test');
const { LoginPage }         = require('../page/loginPage');
const { ProductPage }       = require('../page/ProductPage');
const { CartPage }          = require('../page/CartPage');
const { CheckoutPage }      = require('../page/checkoutpage');
const { users, checkoutInfo } = require('../utils/testData');

// console.log('users:', users);
// console.log('checkoutInfo:', checkoutInfo);


test.describe('Checkout Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    // login using users.standard.username and users.standard.password
    // YOUR CODE HERE
    await loginPage.goto();
    await loginPage.login( users.standard.username, users.standard.password);
  });

  test('TC06 - Complete E2E checkout flow should confirm order', async ({ page }) => {
    const productPage  = new ProductPage(page);
    const cartPage     = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Step 1: Add backpack to cart and go to cart
    // YOUR CODE HERE
    await productPage.addBackpackToCart()
await productPage.goToCart() 

    // Step 2: Proceed to checkout
    // YOUR CODE HERE
    await cartPage.proceedToCheckout();

    // Step 3: Fill shipping info using checkoutInfo.firstName, lastName, postalCode
    // YOUR CODE HERE
await checkoutPage.fillShippingInfo(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);    
    // Step 4: Place order and assert confirmation message
    // YOUR CODE HERE
    await checkoutPage.placeOrder();
    await checkoutPage.assertOrderConfirmed();
  });

});