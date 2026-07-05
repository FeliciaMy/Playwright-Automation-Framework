import { test as setup } from '@playwright/test';
import * as path from 'path';
import { LoginPage } from '../pages/LoginPage';
import { testCredentials } from '../config/credentials';
import {
  applyClerkTestingToken,
  ensureClerkSetup,
  hasClerkApiAuth,
  isAuthStateValid,
  signInTestUser,
} from './helpers/clerk';

const authFile = path.resolve('playwright/.auth/user.json');

setup.beforeAll(async () => {
  await ensureClerkSetup();
});

setup('authenticate', async ({ page, browser }) => {
  // UI-only Clerk login sessions expire quickly; always refresh when no API key.
  if (hasClerkApiAuth() && (await isAuthStateValid(browser, authFile))) {
    return;
  }

  await applyClerkTestingToken(page);

  const usedClerkApi = await signInTestUser(
    page,
    testCredentials.email,
    testCredentials.password
  );

  const loginPage = new LoginPage(page);
  if (!usedClerkApi) {
    await loginPage.navigateToSignIn();
    await loginPage.login(testCredentials.email, testCredentials.password);
  }

  await loginPage.verifyDashboardReached();
  await page.context().storageState({ path: authFile });
});
