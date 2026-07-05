import { Page, Locator, expect } from '@playwright/test';
import { baseUrl } from '../config/credentials';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected async gotoApp(path = '/', retries = 2) {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const url = `${baseUrl}${normalizedPath}`;

    for (let attempt = 0; attempt <= retries; attempt += 1) {
      try {
        await this.page.goto(url, {
          waitUntil: 'domcontentloaded',
          timeout: 60_000,
        });
        return;
      } catch (error) {
        if (attempt === retries) {
          throw error;
        }
        await this.page.waitForTimeout(2000);
      }
    }
  }

  async ensureOnDashboard() {
    const newProjectButton = this.page.getByRole('button', { name: 'New Project' });
    const redirecting = this.page.getByText(/redirecting you to your workspace/i);
    const signInEmail = this.page.getByRole('textbox', { name: /email/i });

    await redirecting.waitFor({ state: 'hidden', timeout: 30_000 }).catch(() => {});

    for (let attempt = 0; attempt < 3; attempt += 1) {
      const onSignIn =
        this.page.url().includes('sign-in') ||
        (await signInEmail.first().isVisible({ timeout: 2000 }).catch(() => false));

      if (onSignIn) {
        await this.page
          .waitForURL((url) => !url.pathname.includes('sign-in'), {
            timeout: 25_000,
            waitUntil: 'domcontentloaded',
          })
          .catch(() => {});

        if (this.page.url().includes('sign-in')) {
          await this.page.goto(`${baseUrl}/dashboard`, {
            waitUntil: 'domcontentloaded',
            timeout: 45_000,
          });
        }
        await redirecting.waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => {});
      } else if (!(await newProjectButton.isVisible({ timeout: 5000 }).catch(() => false))) {
        await this.page.goto(`${baseUrl}/dashboard`, {
          waitUntil: 'domcontentloaded',
          timeout: 45_000,
        });
      }

      if (await newProjectButton.isVisible({ timeout: 25_000 }).catch(() => false)) {
        return;
      }

      await this.page.waitForTimeout(1500);
    }

    await expect(newProjectButton).toBeVisible({ timeout: 30_000 });
  }
}