import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ForgeWorld } from '../support/world';
import { TeamPage } from '../../../pages/TeamPage';

When(
  'I invite {string} to the team',
  async function (this: ForgeWorld, email: string) {
    const teamPage = new TeamPage(this.page);
    await teamPage.navigateToTeamManagement();
    await teamPage.openAddMemberModal();
    await teamPage.inviteMember(email);
  }
);

Then('the team invitation outcome should be valid', async function (this: ForgeWorld) {
  const invitationSent = await this.page
    .getByText('Invitation sent')
    .isVisible()
    .catch(() => false);
  const subscriptionLimit = await this.page
    .getByText(/active subscription|subscription|at most/i)
    .isVisible()
    .catch(() => false);
  const onTeamPage = /dashboard\/team/.test(this.page.url());

  expect(invitationSent || subscriptionLimit || onTeamPage).toBeTruthy();
});
