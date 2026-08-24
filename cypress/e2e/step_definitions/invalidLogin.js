import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../support/page_object/LoginPage";

const loginPage = new LoginPage();

Given("I am on the login page", () => {
  loginPage.open();
});

When("I attempt to log in with email {string} and password {string}", (email, password) => {
  loginPage.login(email, password);
});

Then("I should remain on the login page", () => {
  loginPage.isLoginPageDisplayed();
});

Then("I should see an error message that includes {string}", (expectedMessage) => {
  loginPage.getErrorMessage().should('include', expectedMessage);
});