import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../support/page_object/HomePage";

const homePage = new HomePage();

Given("I open the {string} site", () => {
  homePage.open();
});

Then("the URL should include {string}", (partialUrl) => {
  cy.url().should('include', partialUrl);
});

When("I search for the product {string}", (keyword) => {
  homePage.searchForProduct(keyword);
});

Then("product results should be displayed", () => {
  homePage.productTitles().should('exist');
  homePage.productTitles().should('have.length.greaterThan', 0);
});

Then("the product {string} should be visible", (productName) => {
  homePage.productTitleByName(productName).should('be.visible');
});

Then("every product title should contain {string}", (keyword) => {
  homePage.productTitles().each(($el) => {
    expect($el.text().toLowerCase()).to.include(keyword.toLowerCase());
  });
});