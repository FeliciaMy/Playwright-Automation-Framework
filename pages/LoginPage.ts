import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private headingCampaign: Locator;
  private loginLink: Locator;
  private emailInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private newProjectButton: Locator;

  constructor(page: Page) {
    super(page);
    this.headingCampaign = page.getByRole('heading', {
      name: /Execution-Ready Campaign/i,
    });
    this.loginLink = page.getByRole('link', { name: 'Login' });
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.newProjectButton = page.getByRole('button', { name: 'New Project' });
  }

  async navigateToHome() {
    await this.gotoApp('/');
    await expect(this.headingCampaign).toBeVisible();
  }

  private emailInputLocator() {
    return this.page
      .getByRole('textbox', { name: /email/i })
      .or(this.page.locator('input[name="identifier"]'));
  }

  private async waitForSignInForm() {
    await this.page
      .waitForFunction(
        () => typeof (window as Window & { Clerk?: { loaded?: boolean } }).Clerk !== 'undefined',
        { timeout: 60_000 }
      )
      .catch(() => {});

    await this.page
      .waitForFunction(
        () => (window as Window & { Clerk?: { loaded?: boolean } }).Clerk?.loaded === true,
        { timeout: 60_000 }
      )
      .catch(() => {});

    const email = this.emailInputLocator();
    for (let attempt = 0; attempt < 3; attempt += 1) {
      if (await email.first().isVisible({ timeout: 20_000 }).catch(() => false)) {
        return;
      }

      await this.page.reload({ waitUntil: 'domcontentloaded' });
      await this.page.waitForTimeout(2000);
    }

    await expect(email.first()).toBeVisible({ timeout: 30_000 });
  }

  async navigateToSignIn() {
    await this.gotoApp('/sign-in');
    await this.waitForSignInForm();
  }

  async clickLoginLink() {
    await this.loginLink.click();

    const onSignIn = await this.page
      .waitForURL(/sign-in/, { timeout: 5000, waitUntil: 'domcontentloaded' })
      .then(() => true)
      .catch(() => false);

    if (!onSignIn) {
      await this.gotoApp('/sign-in');
    }

    await this.waitForSignInForm();
  }

  async login(email: string, password: string) {
    const emailField = this.emailInputLocator();
    await emailField.first().fill(email);
    await this.passwordInput.fill(password);
    await expect(this.loginButton).toBeEnabled();

    const signInResponse = this.page.waitForResponse(
      (response) =>
        response.url().includes('clerk.accounts.dev') &&
        response.url().includes('/sign_ins') &&
        response.request().method() === 'POST',
      { timeout: 45_000 }
    );

    await this.loginButton.click();
    const response = await signInResponse;
    expect(response.status()).toBeLessThan(400);

    await this.page
      .waitForURL((url) => !url.pathname.includes('sign-in'), {
        timeout: 60_000,
        waitUntil: 'domcontentloaded',
      })
      .catch(() => {});
  }

  async verifyDashboardReached() {
    await this.ensureOnDashboard();
  }
}
