import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { baseUrl } from '../config/credentials';

export class TeamPage extends BasePage {
  private teamTabLink: Locator;
  private teamManagementHeading: Locator;
  private addTeamMemberButton: Locator;
  private emailAddressInput: Locator;
  private sendInvitationButton: Locator;
  private invitationSentMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.teamTabLink = page.getByRole('link', { name: 'Team' });
    this.teamManagementHeading = page.getByRole('heading', {
      name: 'Team Management',
    });
    this.addTeamMemberButton = page.getByRole('button', { name: 'Add team member' });
    this.emailAddressInput = page.getByRole('textbox', { name: 'Email address' });
    this.sendInvitationButton = page.getByRole('button', { name: 'Send invitation' });
    this.invitationSentMessage = page.getByText('Invitation sent', { exact: true });
  }

  async navigateToTeamManagement() {
    await this.ensureOnDashboard();

    if (!(await this.teamManagementHeading.isVisible({ timeout: 3000 }).catch(() => false))) {
      await this.page.goto(`${baseUrl}/dashboard/team`, {
        waitUntil: 'domcontentloaded',
        timeout: 45_000,
      });
    }

    if (!(await this.teamManagementHeading.isVisible({ timeout: 5000 }).catch(() => false))) {
      await this.teamTabLink.click();
      await this.page
        .waitForURL(/\/dashboard\/team/, { timeout: 20_000, waitUntil: 'domcontentloaded' })
        .catch(() => {});
    }

    await expect(this.teamManagementHeading).toBeVisible({ timeout: 30_000 });
  }

  async openAddMemberModal() {
    await this.addTeamMemberButton.click();
    await expect(
      this.page.getByRole('heading', { name: 'Invite someone to your team' })
    ).toBeVisible();
  }

  async inviteMember(email: string) {
    await this.emailAddressInput.fill(email);

    const inviteResponsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes('/api/organization/invite_user') &&
        response.request().method() === 'POST',
      { timeout: 15000 }
    );

    await this.sendInvitationButton.click();
    const inviteResponse = await inviteResponsePromise;

    if (inviteResponse.status() === 400) {
      const body = await inviteResponse.json();
      expect(body.errors?.message).toMatch(/subscription/i);
      return;
    }

    expect(inviteResponse.ok()).toBeTruthy();
    await expect(this.invitationSentMessage).toBeVisible({ timeout: 10000 });
  }
}
