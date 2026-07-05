import { When, Then } from '@cucumber/cucumber';
import { ForgeWorld } from '../support/world';
import { OrganizationPage } from '../../../pages/OrganizationPage';

When(
  'I create a new organization named {string}',
  async function (this: ForgeWorld, companyName: string) {
    const organizationPage = new OrganizationPage(this.page);
    await organizationPage.openOrganizationWizard();
    await organizationPage.enterCompanyName(companyName);
    await organizationPage.submitOrganizationForm();
  }
);

Then(
  'the organization workflow should complete successfully',
  async function (this: ForgeWorld) {
    const organizationPage = new OrganizationPage(this.page);
    await organizationPage.verifyOrganizationCreatedSuccessfully();
  }
);
