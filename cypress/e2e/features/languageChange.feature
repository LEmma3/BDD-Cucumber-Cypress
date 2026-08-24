@ui
Feature: Language switching

  As a user
  I want to switch the site language
  So that I can browse the site in my preferred language

  @smoke @regression
  Scenario: Switch the site language from English to Spanish
    Given I am on the home page
    Then the current language should be "EN"
    When I open the language dropdown
    And I select "Spanish" as the language
    Then the home text should be translated to "Inicio"
    And the current language should be "ES"