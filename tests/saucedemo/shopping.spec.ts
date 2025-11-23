import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/saucedemo/LoginPage';
import { InventoryPage } from '../../pages/saucedemo/InventoryPage';
import { CartPage } from '../../pages/saucedemo/CartPage';
import { CheckoutInfoPage } from '../../pages/saucedemo/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../../pages/saucedemo/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../../pages/saucedemo/CheckoutCompletePage';


test('TC_004: Add item to cart and verify', async ({ page }) => {
const login = new LoginPage(page);
const inventory = new InventoryPage(page);
const cart = new CartPage(page);

await login.gotoLoginPage();
await login.login('standard_user', 'secret_sauce');

await inventory.addBackpackToCart();
await inventory.goToCart();

const itemName = await cart.getItemName();
expect(itemName).toContain('Sauce Labs Backpack');
});

test('TC_006: Remove item from cart', async ({ page }) => {
const login = new LoginPage(page);
const inventory = new InventoryPage(page);
const cart = new CartPage(page);

await login.gotoLoginPage();
await login.login('standard_user', 'secret_sauce');

await inventory.addBackpackToCart();
await inventory.goToCart();

await cart.removeItem();

const isStillVisible = await page.isVisible(cart.cartItem).catch(() => false);
expect(isStillVisible).toBeFalsy();
});

test('TC_007: Complete entire checkout process', async ({ page }) => {
const login = new LoginPage(page);
const inventory = new InventoryPage(page);
const cart = new CartPage(page);
const info = new CheckoutInfoPage(page);
const overview = new CheckoutOverviewPage(page);
const complete = new CheckoutCompletePage(page);

await login.gotoLoginPage();
await login.login('standard_user', 'secret_sauce');

await inventory.addBackpackToCart();
await inventory.goToCart();

await cart.clickCheckout();
await info.enterCustomerInfo();
await overview.clickFinish();

const msg = await complete.getSuccessMessage();
expect(msg).toContain('Thank you for your order!');
});
