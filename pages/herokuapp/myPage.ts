// pages/myPage.ts
import BasePage from './BasePage';
import { Page } from '@playwright/test';

export default class MyPage extends BasePage {
  readonly header = 'h2';
  readonly logoutBtn = 'a.button';

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await super.goto('/secure');
  }

  async getHeaderText() {
    return await this.getText(this.header);
  }

  async logout() {
    await this.click(this.logoutBtn);
  }
}
