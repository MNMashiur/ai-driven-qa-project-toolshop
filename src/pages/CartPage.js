class CartPage {
  constructor(page) {
    this.page = page;
    this.cartRows = page.locator('table tbody tr');
    this.proceedCheckoutBtn = page.locator('[data-test="proceed-1"]');
    this.proceedAddressBtn = page.locator('[data-test="proceed-2"]');
    this.proceedPaymentBtn = page.locator('[data-test="proceed-3"]');
    this.paymentMethodSelect = page.locator('[data-test="payment-method"]');
    this.finishBtn = page.locator('[data-test="finish"]');
    this.successAlert = page.locator('.alert-success');
  }

  async goto() {
    await this.page.goto('/checkout');
  }
}

module.exports = { CartPage };
