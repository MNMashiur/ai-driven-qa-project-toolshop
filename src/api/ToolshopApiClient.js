class ToolshopApiClient {
  constructor(request, baseUrl = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com') {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  async register(userPayload) {
    return this.request.post(`${this.baseUrl}/users/register`, { data: userPayload });
  }

  async login(email, password) {
    return this.request.post(`${this.baseUrl}/users/login`, {
      data: { email, password },
    });
  }

  async getMe(token) {
    return this.request.get(`${this.baseUrl}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async logout(token) {
    return this.request.get(`${this.baseUrl}/users/logout`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async getProducts(params = {}) {
    return this.request.get(`${this.baseUrl}/products`, { params });
  }

  async searchProducts(query) {
    return this.request.get(`${this.baseUrl}/products/search`, { params: { q: query } });
  }

  async getProductById(productId) {
    return this.request.get(`${this.baseUrl}/products/${productId}`);
  }

  async createCart() {
    return this.request.post(`${this.baseUrl}/carts`);
  }

  async addItemToCart(cartId, productId, quantity = 1) {
    return this.request.post(`${this.baseUrl}/carts/${cartId}`, {
      data: { product_id: productId, quantity },
    });
  }

  async getCart(cartId) {
    return this.request.get(`${this.baseUrl}/carts/${cartId}`);
  }

  async deleteCart(cartId) {
    return this.request.delete(`${this.baseUrl}/carts/${cartId}`);
  }

  async createInvoice(token, invoicePayload) {
    return this.request.post(`${this.baseUrl}/invoices`, {
      headers: { Authorization: `Bearer ${token}` },
      data: invoicePayload,
    });
  }

  async getInvoices(token) {
    return this.request.get(`${this.baseUrl}/invoices`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async addFavorite(token, productId) {
    return this.request.post(`${this.baseUrl}/favorites`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { product_id: productId },
    });
  }

  async getFavorites(token) {
    return this.request.get(`${this.baseUrl}/favorites`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async deleteFavorite(token, favoriteId) {
    return this.request.delete(`${this.baseUrl}/favorites/${favoriteId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async sendMessage(payload) {
    return this.request.post(`${this.baseUrl}/messages`, { data: payload });
  }
}

module.exports = { ToolshopApiClient };
