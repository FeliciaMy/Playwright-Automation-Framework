@bdd @team
Feature: Team management
  As an authenticated user
  I want to invite team members
  So that I can collaborate on projects

  Scenario: Invite a team collaborator
    Given I am on the Forge dashboard
    When I invite "feliciam@gmail.com" to the team
    Then the team invitation outcome should be valid
