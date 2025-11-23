import { BasePage } from './BasePage';  // <-- named export

export class CartPage extends BasePage {
checkoutButton = '[data-test="checkout"]';
cartItem = '.inventory_item_name';
removeButton = '[data-test="remove-sauce-labs-backpack"]';

async getItemName() {
return this.page.textContent(this.cartItem);
}

async removeItem() {
await this.page.click(this.removeButton);
}

async clickCheckout() {
await this.page.click(this.checkoutButton);
}
}
