// tests/login.spec.ts
import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/herokuapp/LoginPage';
import MyPage from '../../pages/herokuapp/myPage';

test('Should login successfully on HerokuApp', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const myPage = new MyPage(page);

  await loginPage.goto();

  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  // Validate success (flash message)
  const message = await loginPage.getFlashMessage();
  expect(message).toContain('You logged into a secure area!');

  // Validate secure area content
  const header = await myPage.getHeaderText();
  expect(header).toBe('Secure Area');

  // Click logout
  await myPage.logout();
});
