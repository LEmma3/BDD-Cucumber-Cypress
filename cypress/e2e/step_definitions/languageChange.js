import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../support/page_object/HomePage";

const homePage = new HomePage();

Given("I am on the home page", () => {
  homePage.open();
});

Then("the current language should be {string}", (languageCode) => {
  homePage.getCurrentLanguage().should('contain', languageCode);
});

When("I open the language dropdown", () => {
  homePage.languageDropdown.click();
});

When("I select {string} as the language", (language) => {
  const languageMap = {
    Spanish: homePage.spanishLanguage,
  };
  languageMap[language].click();
});

Then("the home text should be translated to {string}", (translatedText) => {
  homePage.homeTextTranslate.should('be.visible').and('have.text', translatedText);
});