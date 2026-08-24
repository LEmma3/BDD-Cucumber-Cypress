# BDD-Cucumber-Cypress

Cypress UI test automation framework integrated with **Cucumber/Gherkin** for Behavior-Driven Development (BDD).

The project automates the [Practice Software Testing](https://practicesoftwaretesting.com/) website and demonstrates how existing Cypress UI tests can be refactored into Cucumber scenarios, organized with tags, executed through npm scripts, and integrated into a GitHub Actions CI pipeline.

## Task

The project was created to fulfill the following requirements:

1. Integrate Cucumber with an existing Test Automation Framework.
2. Refactor existing UI tests to use Cucumber.
3. Add Cucumber tags to feature files and scenarios.
4. Add npm scripts for running UI tests using Cucumber tags.
5. Run the Cucumber UI tests as part of the existing CI job.

## BDD / Cucumber Features

Five existing UI tests were refactored into Cucumber scenarios.

### 1. Invalid Login

**Feature:** `invalidLogin.feature`

Tests that a user cannot log in using invalid credentials and that an appropriate error message is displayed.

Tags:

```gherkin
@ui
@smoke
```

The scenario verifies that the user remains on the login page and receives the expected invalid-login error message.

### 2. Language Switching

**Feature:** `languageChange.feature`

Tests switching the website language from English to Spanish.

Tags:

```gherkin
@ui
@smoke @regression
```

The scenario verifies:

* The initial language is English.
* Spanish can be selected.
* The page text is translated to Spanish.
* The selected language changes to Spanish.

### 3. Product Comparison

**Feature:** `productComparison.feature`

Tests adding two products to the comparison list and opening the comparison page.

Tags:

```gherkin
@ui
@regression
```

The scenario verifies:

* The comparison page is opened.
* Exactly two distinct products are displayed.
* The products have different prices.
* Product specification rows are displayed.

### 4. Product Sorting

**Feature:** `productSorting.feature`

Tests sorting products by price from low to high.

Tags:

```gherkin
@ui
@smoke @regression
```

The scenario verifies that product prices are displayed in ascending order after selecting the `Price (Low - High)` sorting option.

### 5. Product Search

**Feature:** `searchByKeyword.feature`

Tests searching for products using the keyword `hammer`.

Tags:

```gherkin
@ui
@smoke @regression @negative
```

The scenario verifies that:

* Search results are displayed.
* `Court Hammer` is visible.
* Product titles contain the searched keyword.

## Cucumber Tags

Tags are used to organize scenarios into different test groups.

The project currently uses the following tags:

| Tag           | Purpose                            |
| ------------- | ---------------------------------- |
| `@ui`         | Identifies UI tests                |
| `@smoke`      | Identifies smoke tests             |
| `@regression` | Identifies regression tests        |
| `@negative`   | Identifies negative test scenarios |

For example:

```gherkin
@ui
Feature: Product sorting

@smoke @regression
Scenario: Sort products by price ascending
```

This allows individual groups of scenarios to be executed without running the complete UI test suite.

## Running the Tests

### Install dependencies

Clone the repository and install the required dependencies:

```bash
npm install
```

### Run all Cypress tests

```bash
npm test
```

### Run all Cucumber UI tests

```bash
npm run test:ui
```

The `test:ui` script executes the feature files with the `@ui` tag in Chrome.

### Run smoke tests

```bash
npm run test:ui:smoke
```

### Run regression tests

```bash
npm run test:ui:regression
```

### Run negative tests

```bash
npm run test:ui:negative
```

### Run all feature files

```bash
npm run test:all
```

## Tag-Based Test Execution

The npm scripts use Cypress environment variables to pass the Cucumber tag expression to the preprocessor.

For example:

```bash
npx cypress run \
  --spec "cypress/e2e/features/**/*.feature" \
  --env tags=@smoke \
  --headless \
  --browser chrome
```

This executes only scenarios marked with:

```gherkin
@smoke
```

Tag-based execution makes it possible to run smaller test suites depending on the purpose of the test run.

## Continuous Integration

The Cucumber UI tests are integrated into the existing GitHub Actions workflow:

```text
.github/workflows/ui-tests.yml
```