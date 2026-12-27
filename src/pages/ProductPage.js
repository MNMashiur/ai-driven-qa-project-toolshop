class ProductPage {
  constructor(page) {
    this.page = page;
    this.productName = page.locator('[data-test="product-name"]');
    this.unitPrice = page.locator('[data-test="unit-price"]');
    this.increaseQtyBtn = page.locator('[data-test="increase-quantity"]');
    this.decreaseQtyBtn = page.locator('[data-test="decrease-quantity"]');
    this.qtyInput = page.locator('[data-test="quantity"]');
    this.addToCartBtn = page.locator('[data-test="add-to-cart"]');
    this.addToFavoritesBtn = page.locator('[data-test="add-to-favorites"]');
    this.toastMessage = page.locator('.toast-message, #toast-container');
  }

  async addToCart() {
    await this.addToCartBtn.click();
  }

  async addToFavorites() {
    await this.addToFavoritesBtn.click();
  }
}

module.exports = { ProductPage };
