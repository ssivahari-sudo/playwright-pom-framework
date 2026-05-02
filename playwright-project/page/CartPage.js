const { expect } = require('@playwright/test');

class CartPage {

  constructor(page) {
    this.page           = page;
    this.cartItem       = page.locator('.cart_item');
    this.checkoutBtn    = page.locator('[data-test="checkout"]');
    this.removeBtn      = page.locator('[data-test="remove-sauce-labs-backpack"]');
  }

  async assertItemInCart(itemName) {
    await expect(this.cartItem).toContainText(itemName);
  }

  async removeItemFromCart() {
    await this.removeBtn.click();
  }

  async proceedToCheckout() {
    await this.checkoutBtn.click();
  }

}

module.exports = { CartPage };