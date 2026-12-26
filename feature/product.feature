Feature: Demoblaze product page
  As a shopper
  I want to add a product to my cart
  So that I can buy it

  # Test data: testdata/product.json, keyed by scenario name.

  Background:
    Given I am on the Demoblaze home page

  @regression
  Scenario: A product can be added to the cart
    When I add a product to the cart
    And I open my cart
    Then my cart should contain the product
