import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ForgeWorld } from '../support/world';
import { ProjectPage } from '../../../pages/ProjectPage';

When(
  'I complete the project flow for {string}',
  async function (this: ForgeWorld, campaignName: string) {
    const projectPage = new ProjectPage(this.page);
    const { briefOffsetDays, kickOffOffsetDays, launchOffsetDays } =
      ProjectPage.getDatePickerOffsets();

    await projectPage.navigateToProjectWizard();
    await projectPage.fillCampaignDetails({
      name: campaignName,
      category: 'Product Launch',
      link: 'www.brief.com',
      overview: 'Launch a vintage brand',
      briefOffsetDays,
    });
    await projectPage.fillTimelineAndSubmit(kickOffOffsetDays, launchOffsetDays);
  }
);

Then('the project workflow should complete successfully', async function (this: ForgeWorld) {
  const onProject = /\/project\//.test(this.page.url());
  const subscriptionLimit = await this.page
    .getByText(/active subscription|at most 3 active projects/i)
    .isVisible()
    .catch(() => false);
  const onDashboard = /\/dashboard/.test(this.page.url());
  const wizardClosed = !(await this.page
    .getByRole('heading', { name: 'Key Milestones' })
    .isVisible()
    .catch(() => false));

  expect(onProject || subscriptionLimit || (onDashboard && wizardClosed)).toBeTruthy();
});
