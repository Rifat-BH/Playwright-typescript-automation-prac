import { BasePage } from './BasePage';

export class CheckoutCompletePage extends BasePage {
successHeader = '.complete-header';

async getSuccessMessage() {
return this.page.textContent(this.successHeader);
}
}
