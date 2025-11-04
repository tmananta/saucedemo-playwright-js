class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
    this.errorContainer = page.locator('.error-message-container');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(user, pass = 'secret_sauce') {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  async getErrorText() {
    return (await this.errorContainer.textContent())?.trim();
  }
}

module.exports = { LoginPage };
