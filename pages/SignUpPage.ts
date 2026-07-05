import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { baseUrl } from '../config/credentials';

export class SignUpPage extends BasePage {
  private signUpLink: Locator;
  private planningHeading: Locator;
  private agencyButton: Locator;
  private continueButton: Locator;
  private firstNameInput: Locator;
  private lastNameInput: Locator;
  private emailInput: Locator;
  private passwordInput: Locator;
  private createAccountHeading: Locator;
  private createAccountButton: Locator;
  private checkEmailHeading: Locator;
  private headingCampaign: Locator;

  constructor(page: Page) {
    super(page);
    this.headingCampaign = page.getByRole('heading', {
      name: /Execution-Ready Campaign/i,
    });
    this.signUpLink = page.getByRole('link', { name: 'Sign Up' });
    this.planningHeading = page.getByRole('heading', {
      name: 'How are you planning to use',
    });
    this.agencyButton = page.getByRole('button', { name: 'Agency' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.createAccountHeading = page.getByRole('heading', {
      name: 'Create your account',
    });
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    this.checkEmailHeading = page.getByRole('heading', { name: 'Check your email' });
  }

  async navigateToHome() {
    await this.gotoApp('/');
    await expect(this.headingCampaign).toBeVisible();
  }

  async clickSignUpLink() {
    await this.signUpLink.click();
    await expect(this.planningHeading).toBeVisible({ timeout: 30000 });
  }

  async navigateToSignUp() {
    await this.gotoApp('/sign-up');

    const onPlanningStep = await this.planningHeading
      .isVisible({ timeout: 10_000 })
      .catch(() => false);
    if (onPlanningStep) {
      return;
    }

    const agencyVisible = await this.agencyButton
      .isVisible({ timeout: 5000 })
      .catch(() => false);
    if (agencyVisible) {
      return;
    }

    await this.gotoApp('/');
    await expect(this.headingCampaign).toBeVisible();
    await this.clickSignUpLink();
  }

  async selectAgencyAndContinue() {
    await this.agencyButton.click();
    await this.continueButton.click();
    await this.page.waitForURL(/sign-up\/form/, {
      timeout: 30000,
      waitUntil: 'domcontentloaded',
    });
    await expect(this.createAccountHeading).toBeVisible({ timeout: 30000 });
  }

  async fillRegistrationForm(details: {
    first: string;
    last: string;
    email: string;
    pass: string;
  }) {
    await this.firstNameInput.fill(details.first);
    await this.lastNameInput.fill(details.last);
    await this.emailInput.fill(details.email);
    await this.passwordInput.fill(details.pass);
  }

  async submitRegistration() {
    await this.createAccountButton.click();
  }

  async verifyCheckEmailScreenIsVisible() {
    await expect(this.checkEmailHeading).toBeVisible({ timeout: 15000 });
  }
}
