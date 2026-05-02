const { expect } = require('@playwright/test');

class CheckoutPage {

  constructor(page) {
    this.page          = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput  = page.locator('[data-test="lastName"]');
    this.postalInput    = page.locator('[data-test="postalCode"]');
    this.continueBtn    = page.locator('[data-test="continue"]');
    this.finishBtn      = page.locator('[data-test="finish"]');
    this.confirmHeader  = page.locator('.complete-header');
  }

  async fillShippingInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalInput.fill(postalCode);
    await this.continueBtn.click();
  }

  async placeOrder() {
    await this.finishBtn.click();
  }

  async assertOrderConfirmed() {
    await expect(this.confirmHeader).toHaveText('Thank you for your order!');
  }

}

module.exports = { CheckoutPage };