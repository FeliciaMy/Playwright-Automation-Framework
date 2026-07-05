@bdd @organization
Feature: Organization management
  As an authenticated user
  I want to create organizations
  So that I can manage company workspaces

  Scenario: Create a new organization company profile
    Given I am on the Forge dashboard
    When I create a new organization named "New Company"
    Then the organization workflow should complete successfully
