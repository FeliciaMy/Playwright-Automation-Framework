import { test } from '@playwright/test';
import { ProjectPage } from '../pages/ProjectPage';

test.describe('Project Configuration Workflows', () => {
  let projectPage: ProjectPage;

  test.beforeEach(async ({ page }) => {
    projectPage = new ProjectPage(page);
    await projectPage.ensureOnDashboard();
  });

  test('Should create a multi-step project deployment successfully', async () => {
    const { briefOffsetDays, kickOffOffsetDays, launchOffsetDays } =
      ProjectPage.getDatePickerOffsets();

    await projectPage.navigateToProjectWizard();
    await projectPage.fillCampaignDetails({
      name: 'New Vintage Campaign',
      category: 'Product Launch',
      link: 'www.brief.com',
      overview: 'Launch a vintage brand',
      briefOffsetDays,
    });
    await projectPage.fillTimelineAndSubmit(kickOffOffsetDays, launchOffsetDays);
  });
});
