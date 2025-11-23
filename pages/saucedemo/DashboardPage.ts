// pages/saucedemo/DashboardPage.ts
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  inventoryHeader = '.title';

  async isLoggedIn() {
    return this.page.isVisible(this.inventoryHeader);
  }
}
