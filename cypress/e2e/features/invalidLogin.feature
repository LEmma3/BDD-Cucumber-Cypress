@ui
Feature: Invalid login

  As a user
  I want to be prevented from logging in with wrong credentials
  So that my account stays secure

  @smoke
  Scenario: Stay on login page and display an error message when invalid credentials are submitted
    Given I am on the login page
    When I attempt to log in with email "email@email.com" and password "wrongpassword"
    Then I should remain on the login page
    And I should see an error message that includes "Invalid email or password"