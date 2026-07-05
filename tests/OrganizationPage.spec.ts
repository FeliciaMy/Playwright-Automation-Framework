import { test } from '@playwright/test';
import { OrganizationPage } from '../pages/organizationPage';

test.describe('Organization Workflows', () => {
  let organizationPage: OrganizationPage;

  test.beforeEach(async ({ page }) => {
    organizationPage = new OrganizationPage(page);
    await organizationPage.ensureOnDashboard();
  });

  test('Should allow a user to create a new organization company profiles', async () => {
    await organizationPage.openOrganizationWizard();
    await organizationPage.enterCompanyName('New Company');
    await organizationPage.submitOrganizationForm();
    await organizationPage.verifyOrganizationCreatedSuccessfully();
  });
});
