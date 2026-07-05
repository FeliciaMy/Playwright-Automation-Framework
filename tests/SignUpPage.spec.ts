import { test } from '@playwright/test';
import { SignUpPage } from '../pages/SignUpPage';
import { signupTestData } from '../config/credentials';
import { applyClerkTestingToken, ensureClerkSetup } from './helpers/clerk';

test.describe('Registration Tests', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  let signUpPage: SignUpPage;

  test.beforeAll(async () => {
    await ensureClerkSetup();
  });

  test.beforeEach(async ({ page }) => {
    await applyClerkTestingToken(page);
    signUpPage = new SignUpPage(page);
  });

  test('Should complete agency registration successfully', async () => {
    await signUpPage.navigateToHome();
    await signUpPage.clickSignUpLink();
    await signUpPage.selectAgencyAndContinue();
    await signUpPage.fillRegistrationForm({
      first: signupTestData.first,
      last: signupTestData.last,
      email: signupTestData.email,
      pass: signupTestData.password,
    });
    await signUpPage.submitRegistration();
    await signUpPage.verifyCheckEmailScreenIsVisible();
  });
});
