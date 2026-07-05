@bdd @project
Feature: Project configuration
  As an authenticated user
  I want to create projects
  So that I can launch campaign briefs

  Scenario: Create a multi-step project
    Given I am on the Forge dashboard
    When I complete the project flow for "New Vintage Campaign"
    Then the project workflow should complete successfully
