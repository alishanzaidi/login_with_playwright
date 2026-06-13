import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  username = '#username';
  password = '#password';
  loginBtn = 'button[type="submit"]';
  successMsg = '#flash';

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
  }

  async enterUsername(username: string) {
    await this.page.fill(this.username, username);
  }

  async enterPassword(password: string) {
    await this.page.fill(this.password, password);
  }

  async clickLogin() {
    await this.page.click(this.loginBtn);
  }
}