import { Given } from '@cucumber/cucumber';
import { ForgeWorld } from '../support/world';
import { LoginPage } from '../../../pages/LoginPage';

Given('I am on the Forge home page', async function (this: ForgeWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.navigateToHome();
});

Given('I am on the Forge sign-in page', async function (this: ForgeWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.navigateToSignIn();
});

Given('I am on the Forge dashboard', async function (this: ForgeWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.ensureOnDashboard();
});
