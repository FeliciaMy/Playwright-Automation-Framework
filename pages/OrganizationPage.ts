import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class OrganizationPage extends BasePage {
  private addNewOrgButton: Locator;
  private companyNameInput: Locator;
  private getStartedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.addNewOrgButton = page.getByRole('menuitem', {
      name: 'Add New Organization',
    });
    this.companyNameInput = page.getByRole('textbox', { name: 'Company Name' });
    this.getStartedButton = page.getByRole('button', { name: 'Get Started' });
  }

  async openOrganizationWizard() {
    await this.ensureOnDashboard();

    for (let attempt = 0; attempt < 2; attempt += 1) {
      const dataTestSwitcher = this.page.locator(
        '[data-test="organization-switcher-button"]'
      );
      const fallbackSwitcher = this.page
        .locator('banner button[aria-haspopup="menu"]')
        .first();

      if (await dataTestSwitcher.isVisible({ timeout: 5000 }).catch(() => false)) {
        await dataTestSwitcher.click();
      } else {
        await fallbackSwitcher.click({ timeout: 15_000 });
      }

      try {
        await this.addNewOrgButton.waitFor({ state: 'visible', timeout: 8000 });
        await this.addNewOrgButton.click();
        await expect(this.companyNameInput).toBeVisible({ timeout: 30_000 });
        return;
      } catch {
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(500);
      }
    }

    await this.addNewOrgButton.click();
    await expect(this.companyNameInput).toBeVisible({ timeout: 30_000 });
  }

  async enterCompanyName(name: string) {
    await this.companyNameInput.fill(name);
  }

  async submitOrganizationForm() {
    await this.getStartedButton.click();
  }

  async verifyOrganizationCreatedSuccessfully() {
    await this.page.waitForURL(/dashboard|company-details/, { timeout: 30000 });
  }
}
