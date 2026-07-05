import { After, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, devices } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';
import { ForgeWorld } from './world';
import { applyClerkTestingToken, ensureClerkSetup } from '../../../tests/helpers/clerk';

dotenv.config({ path: path.resolve(__dirname, '../../../.env.test') });
setDefaultTimeout(90_000);

const authFile = path.resolve(__dirname, '../../../playwright/.auth/user.json');
const desktopChrome = devices['Desktop Chrome'];

BeforeAll(async () => {
  await ensureClerkSetup();
  if (!fs.existsSync(authFile)) {
    throw new Error(
      'Missing auth state. Run: npx playwright test --project=setup'
    );
  }
});

Before(async function (this: ForgeWorld, { pickle }) {
  const noAuth = pickle.tags.some((tag) => tag.name === '@no-auth');

  this.browser = await chromium.launch();
  this.context = await this.browser.newContext({
    ...desktopChrome,
    storageState: noAuth
      ? { cookies: [], origins: [] }
      : authFile,
  });
  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(60_000);
  this.page.setDefaultNavigationTimeout(60_000);
  await applyClerkTestingToken(this.page);
});

After(async function (this: ForgeWorld) {
  await this.page?.close();
  await this.context?.close();
  await this.browser?.close();
});
