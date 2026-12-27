class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchSubmit = page.locator('[data-test="search-submit"]');
    this.sortSelect = page.locator('[data-test="sort"]');
    this.productCards = page.locator('a.card');
    this.noResultsMessage = page.locator('[data-test="no-results"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async searchProduct(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchSubmit.click();
  }

  async sortBy(optionValue) {
    await this.sortSelect.selectOption(optionValue);
  }

  async openFirstProduct() {
    await this.productCards.first().click();
  }
}

module.exports = { HomePage };
