import { test } from '@playwright/test';
import { TeamPage } from '../pages/TeamPage';
import { teamInviteEmail } from '../config/credentials';

test.describe('Team Management Actions', () => {
  let teamPage: TeamPage;

  test.beforeEach(async ({ page }) => {
    teamPage = new TeamPage(page);
    await teamPage.ensureOnDashboard();
  });

  test('Should invite a team collaborator or surface subscription requirement', async () => {
    await teamPage.navigateToTeamManagement();
    await teamPage.openAddMemberModal();
    await teamPage.inviteMember(teamInviteEmail);
  });
});
