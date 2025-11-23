import { BasePage } from './BasePage';

export class CheckoutOverviewPage extends BasePage {
finishButton = '[data-test="finish"]';

async clickFinish() {
await this.page.click(this.finishButton);
}
}
