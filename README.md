
[Playwright Typescript Automation Setup.docx](https://github.com/user-attachments/files/23588641/Playwright.Typescript.Automation.Setup.docx)

Playwright Typescript Automation Setup

1️⃣ Create project folder structure
What it is:
 A folder structure is the organization of files and directories in your project. It’s the skeleton of your project. For example, keeping your test files in a tests folder and your page objects in a pages folder.
Why it’s important:
Makes your project organized and easy to maintain.


Helps teammates understand your project quickly.


Supports automation best practices like Page Object Model (POM).


Steps to create:
# Create the main project folder
mkdir playwright-ts-project

# Go inside the project folder
cd playwright-ts-project

# Create subfolders for tests and page objects
mkdir tests pages

Resulting structure:
playwright-ts-project/
├─ tests/
├─ pages/


2️⃣ Initialize Node.js project
What it is:
 Node.js uses a package.json file to manage dependencies, scripts, and project info. Initializing a Node project creates this file.
Why it’s important:
Keeps track of all libraries (like Playwright, TypeScript, ESLint).


Lets you run scripts like npm test.


Makes your project portable and shareable with teammates.


Steps to initialize:
# Initialize a Node.js project
npm init -y

What happens:
A package.json file is created with default settings.


You can now install packages (dependencies) for your project.



3️⃣ Install Playwright and TypeScript dependencies
What it is:
Playwright: A Node.js library to automate browser actions (clicking, typing, navigating).


TypeScript: A strongly typed superset of JavaScript, which helps write safer and more maintainable code.


Why it’s important:
Playwright allows you to write automated browser tests.


TypeScript adds type safety and better tooling (autocomplete, error checks).


Steps to install:
# Install Playwright test runner and browsers
npm i -D @playwright/test playwright

# Install TypeScript and Node.js types
npm i -D typescript ts-node @types/node

# Install browsers needed by Playwright
npx playwright install

What happens:
All packages are saved in node_modules/.


@playwright/test gives you test functions like test(), expect().


playwright install downloads Chromium, Firefox, WebKit browsers for testing.



4️⃣ Install ESLint and Prettier (optional)
What it is:
ESLint: Tool to detect code errors and enforce coding standards.


Prettier: Tool to automatically format code consistently.


Why it’s important:
Ensures code quality and readability.


Prevents common mistakes and enforces team coding style.


Makes collaboration easier.


Steps to install:
# Install ESLint and Prettier as dev dependencies
npm i -D eslint prettier eslint-config-prettier eslint-plugin-import eslint-plugin-unused-imports

# Optional Playwright ESLint plugin
npm i -D eslint-plugin-playwright

Configure ESLint (quick setup):
npx eslint --init

Choose TypeScript + Node.js + recommended rules.


Generates .eslintrc file for your project.


Configure Prettier:
Create a .prettierrc file with rules like:


{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "all"
}


5️⃣ Install Allure reporter
What it is:
Allure: A test report tool that generates beautiful, interactive test reports.


Why it’s important:
Shows which tests passed/failed.


Helps analyze test failures and trends over time.


Useful for teams and CI/CD pipelines.


Steps to install:
# Install Allure integration for Playwright
npm i -D allure-playwright

# Install Allure CLI for generating and viewing reports
npm i -D allure-commandline

Usage:
Add reporter in playwright.config.ts:


reporter: [
  ['list'],
  ['allure-playwright', { outputFolder: 'allure-results' }]
]

Run tests:


npx playwright test

Generate and open Allure report:


npx allure generate allure-results --clean
npx allure open


6️⃣ Generate playwright.config.ts file
What it is:
playwright.config.ts is the central configuration file for Playwright tests.


It defines where your tests are, which browser to use, timeouts, reporters, base URL, etc.


Why it’s important:
Keeps your tests consistent.


Allows easy changes for different environments (dev/staging/production).


Enables reporters like Allure.


Steps to create:
In your project root, create a file:


touch playwright.config.ts

Add the following basic content:


// playwright.config.ts
import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  testDir: './tests',           // folder containing tests
  timeout: 30000,               // 30 seconds per test
  expect: { timeout: 5000 },    // 5 seconds for expect assertions
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // prevent accidental 'test.only' in CI
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],                   // console report
    ['allure-playwright']       // Allure reporter
  ],
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 0,
    ignoreHTTPSErrors: true,
    baseURL: process.env.BASE_URL ?? 'https://example.com', // override with env
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
};

export default config;


7️⃣ Create tsconfig.json file
What it is:
tsconfig.json configures TypeScript compiler options.


It tells TypeScript how to compile your .ts files and which folders to include.


Why it’s important:
Ensures type safety.


Lets you use modern JS features and Node.js types.


Integrates with Playwright for TypeScript tests.


Steps to create:
Create file in root:


touch tsconfig.json

Add content:


{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "lib": ["ES2020", "DOM"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "types": ["node", "playwright"]
  },
  "include": ["tests", "pages", "playwright.config.ts"],
  "exclude": ["node_modules", "dist"]
}


8️⃣ Configure base URL and global settings in Playwright config
What it is:
Base URL: The common root of your application (e.g., https://example.com).


Global settings: Timeouts, retries, browser options, reporter setup.


Why it’s important:
Lets you write tests using relative URLs (e.g., page.goto('/login')).


Ensures consistent behavior across all tests.


Makes environment switching easy.


Steps:
Already partly done in playwright.config.ts:


use: {
  baseURL: process.env.BASE_URL ?? 'https://example.com',
  headless: true,
  viewport: { width: 1280, height: 720 },
  video: 'retain-on-failure',
  screenshot: 'only-on-failure',
}

To override at runtime:


BASE_URL="https://staging.example.com" npx playwright test


9️⃣ Create pages folder and implement BasePage
What it is:
BasePage is a parent class for all page objects.


It contains common functions like click, fill, goto, getText.


Why it’s important:
Avoids repeating code in every page object.


Implements Page Object Model (POM) for maintainable tests.


Steps:
Create pages/BasePage.ts:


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


10️⃣ Create LoginPage.ts and myPage.ts
LoginPage.ts
// pages/LoginPage.ts
import BasePage from './BasePage';
import { Page } from '@playwright/test';

export default class LoginPage extends BasePage {
  readonly emailInput = 'input[name="email"]';
  readonly passwordInput = 'input[name="password"]';
  readonly submitBtn = 'button[type="submit"]';
  readonly errorMsg = '.error-message';

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await super.goto('/login');
  }

  async login(email: string, password: string) {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.submitBtn);
    await this.page.waitForLoadState('networkidle');
  }

  async getError() {
    return await this.getText(this.errorMsg);
  }
}

myPage.ts
// pages/myPage.ts
import BasePage from './BasePage';
import { Page } from '@playwright/test';

export default class MyPage extends BasePage {
  readonly profileName = '.profile-name';
  readonly logoutBtn = 'button#logout';

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await super.goto('/my');
  }

  async getProfileName(): Promise<string> {
    await this.page.waitForSelector(this.profileName);
    return await this.getText(this.profileName);
  }

  async logout() {
    await this.click(this.logoutBtn);
    await this.page.waitForLoadState('networkidle');
  }
}

11️⃣ Create tests folder and add login.spec.ts
What it is:
A test file (*.spec.ts) contains real Playwright tests.


login.spec.ts will use your page objects (LoginPage + MyPage) to test a login scenario.


Why it’s important:
This confirms your Playwright, TypeScript, and folder structure are working correctly.


It’s your first test to validate the full setup: POM + config + Allure + TS.



Step: Create tests folder
If you already have a tests folder, skip this.
mkdir tests


Step: Create test file
Create tests/login.spec.ts:
// tests/login.spec.ts
import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import MyPage from '../pages/myPage';

test.describe('Login Feature', () => {

  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const myPage = new MyPage(page);

    await loginPage.goto();
    await loginPage.login('user@example.com', 'password123');

    const profileName = await myPage.getProfileName();
    expect(profileName).toContain('User'); // Adjust based on your application
  });

});


12️⃣ Run your first Playwright test to validate setup
What it is:
Running your test ensures:
Playwright is installed correctly


Browsers downloaded properly


TypeScript working


Config file correctly applied


Page Object Model functioning


Why it’s important:
This is your first real validation that everything is working exactly as expected.

Step: Run tests
Use:
npx playwright test

If you want to run in headed mode (browser UI visible):
npx playwright test --headed


Expected output
If everything is correct, you will see something like:
Running 1 test using 1 worker
✓ Login Feature › should login successfully with valid credentials (3s)

1 passed (3s)


Optional: Generate Allure report
Since we installed Allure:
npx allure generate allure-results --clean
npx allure open

This opens a beautiful HTML test report with test steps, screenshots, and more.

