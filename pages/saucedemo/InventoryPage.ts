import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
addBackpackButton = '[data-test="add-to-cart-sauce-labs-backpack"]';
cartIcon = '.shopping_cart_link';

async addBackpackToCart() {
await this.page.click(this.addBackpackButton);
}

async goToCart() {
await this.page.click(this.cartIcon);
}
}

