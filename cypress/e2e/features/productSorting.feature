@ui
Feature: Product sorting

  As a user
  I want to sort products by price
  So that I can browse them from cheapest to most expensive

  @smoke @regression
  Scenario: Sort products by price ascending
    Given I am on the home webpage
    When I sort products by "Price (Low - High)"
    Then the product prices should be sorted in ascending order