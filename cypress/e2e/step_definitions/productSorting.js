import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import HomePage from "../../support/page_object/HomePage";

const homePage = new HomePage();

Given("I am on the home webpage", () => {
  homePage.open();
  
});

When("I sort products by {string}", (sortOption) => {
  homePage.sortDropdown().select(sortOption);
});

Then("the product prices should be sorted in ascending order", () => {
  homePage.productPrices().should(($prices) => {
    const prices = [];
    $prices.each((i, el) => {
      prices.push(parseFloat(el.innerText.replace('$', '')));
    });

    const sorted = [...prices].sort((a, b) => a - b);

    expect(prices).to.be.deep.equal(sorted);
    expect(prices[0]).to.be.equal(Math.min(...prices));
  });
});