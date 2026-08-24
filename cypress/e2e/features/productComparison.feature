@ui
Feature: Product comparison

  As a user
  I want to compare products
  So that I can check their prices and specifications side by side

  @regression
  Scenario: Display price comparison correctly
    Given I am on the home page on the "practicesoftwaretesting" website
    When I add the product 1 product to compare
    And I add the product 2 product to compare
    And I go to the comparison page
    Then the URL should include "/comparison"
    And the comparison page should be displayed
    And exactly 2 distinct products should be listed
    And the compared products should have different prices
    And the comparison specification rows should be displayed