import { BasePage } from './BasePage';

export class CheckoutInfoPage extends BasePage {
firstName = '[data-test="firstName"]';
lastName = '[data-test="lastName"]';
postalCode = '[data-test="postalCode"]';
continueButton = '[data-test="continue"]';

async enterCustomerInfo() {
await this.page.fill(this.firstName, "John");
await this.page.fill(this.lastName, "Doe");
await this.page.fill(this.postalCode, "1207");
await this.page.click(this.continueButton);
}
}
