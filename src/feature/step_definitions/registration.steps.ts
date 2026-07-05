import { When, Then } from '@cucumber/cucumber';
import { ForgeWorld } from '../support/world';
import { SignUpPage } from '../../../pages/SignUpPage';
import { signupTestData } from '../../../config/credentials';

When('I register as an agency user', async function (this: ForgeWorld) {
  const signUpPage = new SignUpPage(this.page);
  const uniqueEmail = `forge-bdd-${Date.now()}@chaublog.com`;

  await signUpPage.navigateToHome();
  await signUpPage.clickSignUpLink();
  await signUpPage.selectAgencyAndContinue();
  await signUpPage.fillRegistrationForm({
    first: signupTestData.first,
    last: signupTestData.last,
    email: uniqueEmail,
    pass: signupTestData.password,
  });
  await signUpPage.submitRegistration();
});

Then('I should see the check your email confirmation', async function (this: ForgeWorld) {
  const signUpPage = new SignUpPage(this.page);
  await signUpPage.verifyCheckEmailScreenIsVisible();
});
