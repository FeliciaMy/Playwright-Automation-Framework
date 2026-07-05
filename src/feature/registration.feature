@bdd @registration @no-auth
Feature: Agency registration
  As a new agency user
  I want to register on Forge
  So that I can start creating briefs

  Scenario: Complete agency registration
    When I register as an agency user
    Then I should see the check your email confirmation
