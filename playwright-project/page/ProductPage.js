class ProductPage {

  constructor(page) {
    this.page = page;
    this.productTitle   = page.locator('.title');
    this.addToCartBtn   = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.cartBadge      = page.locator('.shopping_cart_badge');
    this.cartIcon       = page.locator('.shopping_cart_link');
  }

  async assertOnProductsPage() {
    await expect(this.productTitle).toHaveText('Products');
  }

  async addBackpackToCart() {
    await this.addToCartBtn.click();
  }

  async getCartCount() {
    return await this.cartBadge.innerText();
  }

  async goToCart() {
    await this.cartIcon.click();
  }

}

module.exports = { ProductPage };