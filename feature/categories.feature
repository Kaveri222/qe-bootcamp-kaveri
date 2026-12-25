Feature: Demoblaze product categories
  As a shopper
  I want to see the product categories on the home page
  So that I can browse the products I am interested in

  # Test data: testdata/categories.json, keyed by scenario name.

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
