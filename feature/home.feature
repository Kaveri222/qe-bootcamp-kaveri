Feature: Demoblaze home page
  As a shopper
  I want to browse the products by category
  So that I can find what I am interested in

  # Test data: testdata/home.json, keyed by scenario name.

  Background:
    Given I am on the Demoblaze home page

  @smoke
  Scenario: Home page loads
    Then the page title should be correct

  @smoke
  Scenario: All categories are displayed
    Then I should see the categories header
    And I should see all the categories in order

  @smoke
  Scenario: Each category is visible
    Then every category should be visible

  @regression
  Scenario Outline: Filtering by <category>
    When I filter the products by category
    Then I should see only that category's products

    Examples:
      | category |
      | Phones   |
      | Laptops  |
      | Monitors |
