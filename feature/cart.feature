Feature: Demoblaze cart
  As a shopper
  I want to order the products in my cart
  So that I receive them

  # Test data: testdata/cart.json, keyed by scenario name.

  Background:
    Given I am on the Demoblaze home page

  @regression
  Scenario: A shopper can place an order
    When I add a product to the cart
    And I open my cart
    And I place an order
    Then my order should be confirmed
