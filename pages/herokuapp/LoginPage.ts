// pages/LoginPage.ts
import BasePage from './BasePage';
import { Page } from '@playwright/test';

export default class LoginPage extends BasePage {
  readonly usernameInput = '#username';
  readonly passwordInput = '#password';
  readonly loginButton = 'button[type="submit"]';
  readonly flashMessage = '#flash'; // success or error message

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await super.goto('/login');
  }

  async login(username: string, password: string) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
    await this.page.waitForLoadState('networkidle');
  }

  async getFlashMessage() {
    return await this.getText(this.flashMessage);
  }
}
