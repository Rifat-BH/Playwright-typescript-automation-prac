// pages/BasePage.ts
import { Page, Locator } from '@playwright/test';

export default abstract class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path);
  }

  async click(locator: string | Locator) {
    await (typeof locator === 'string' ? this.page.locator(locator) : locator).click();
  }

  async fill(locator: string | Locator, value: string) {
    await (typeof locator === 'string' ? this.page.locator(locator) : locator).fill(value);
  }

  async getText(locator: string | Locator) {
    return await (typeof locator === 'string' ? this.page.locator(locator) : locator).innerText();
  }

  async isVisible(locator: string | Locator) {
    return await (typeof locator === 'string' ? this.page.locator(locator) : locator).isVisible();
  }
}
