import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/saucedemo/LoginPage';
import { DashboardPage } from '../../pages/saucedemo/DashboardPage';


test('TC_001: Login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  await loginPage.gotoLoginPage();
  await loginPage.login('standard_user', 'secret_sauce');

  expect(await dashboard.isLoggedIn()).toBeTruthy();
});

test('TC_002: Login with invalid password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLoginPage();
  await loginPage.login('standard_user', 'wrong_password');

  const msg = await loginPage.getErrorMessage();
  expect(msg).toContain('Username and password do not match');
});

test('TC_003: Try login with blank fields', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLoginPage();
  await loginPage.click(loginPage.loginButton); // Use BasePage method

  const msg = await loginPage.getErrorMessage();
  expect(msg).toContain('Username is required');
});
