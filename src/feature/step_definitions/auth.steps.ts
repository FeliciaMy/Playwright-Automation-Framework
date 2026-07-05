import { When, Then } from '@cucumber/cucumber';
import { ForgeWorld } from '../support/world';
import { LoginPage } from '../../../pages/LoginPage';
import { testCredentials } from '../../../config/credentials';

When('I sign in with valid credentials', async function (this: ForgeWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login(testCredentials.email, testCredentials.password);
});

Then('I should see the Forge dashboard', async function (this: ForgeWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.verifyDashboardReached();
});
