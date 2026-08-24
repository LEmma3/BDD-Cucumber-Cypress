@ui
Feature: Product search

  As a user
  I want to search for products by keyword
  So that I can find relevant items matching my search

  @smoke @regression @negative
  Scenario: Search results match the searched keyword
    Given I open the "practicesoftwaretesting.com" site
    Then the URL should include "practicesoftwaretesting.com"
    When I search for the product "hammer"
    Then product results should be displayed
    And the product "Court Hammer" should be visible
    And every product title should contain "hammer"