import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testCredentials } from '../config/credentials';
import { applyClerkTestingToken, ensureClerkSetup } from './helpers/clerk';

test.describe('Authentication Tests', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  let loginPage: LoginPage;

  test.beforeAll(async () => {
    await ensureClerkSetup();
  });

  test.beforeEach(async ({ page }) => {
    await applyClerkTestingToken(page);
    loginPage = new LoginPage(page);
  });

  test('Should successfully log in with valid credentials', async () => {
    await loginPage.navigateToSignIn();
    await loginPage.login(testCredentials.email, testCredentials.password);
    await loginPage.verifyDashboardReached();
  });
});
