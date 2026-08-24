import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ComparisonPage from "../../support/page_object/ComparisonPage";
import HomePage from "../../support/page_object/HomePage";

const comparisonPage = new ComparisonPage();
const homePage = new HomePage();

Given("I am on the home page on the {string} website", () => {
  homePage.open();
});

When("I add the product {int} product to compare", (index) => {
  homePage.addProductToCompare(index);
});

When("I go to the comparison page", () => {
  homePage.goToComparison();
});

Then("the comparison page should be displayed", () => {
  comparisonPage.isDisplayed();
});

Then("exactly 2 distinct products should be listed", () => {
  comparisonPage.getProductNamesText().then((names) => {
    expect(names).to.have.length(2);
    expect(names[0]).to.not.equal(names[1]);
  });
});

Then("the compared products should have different prices", () => {
  comparisonPage.prices().then(($prices) => {
    const price1 = parseFloat($prices.eq(0).text().replace('$', ''));
    const price2 = parseFloat($prices.eq(1).text().replace('$', ''));

    expect(price1).to.be.a('number');
    expect(price2).to.be.a('number');
    expect(price1).to.not.equal(price2);
  });
});

Then("the comparison specification rows should be displayed", () => {
  comparisonPage.specRows().should('have.length.greaterThan', 0);
});