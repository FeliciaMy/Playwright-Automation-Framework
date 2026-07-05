@bdd @auth @no-auth
Feature: Forge authentication
  As a Forge user
  I want to sign in securely
  So that I can access my workspace

  Scenario: Successful login with valid credentials
    Given I am on the Forge sign-in page
    When I sign in with valid credentials
    Then I should see the Forge dashboard
