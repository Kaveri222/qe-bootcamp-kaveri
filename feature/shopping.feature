Feature: Demoblaze shopping
  As a shopper
  I want to find products, log in and buy
  So that I can get what I need

  # Test data: testdata/shopping.json, keyed by scenario name.

  Background:
    Given I am on the Demoblaze home page

  @regression
  Scenario Outline: Filtering by <category>
    When I filter the products by category
    Then I should see only that category's products

    Examples:
      | category |
      | Phones   |
      | Laptops  |
      | Monitors |

  @regression
  Scenario: A registered shopper can log in
    Given I am a registered shopper
    When I log in
    Then I should be greeted by name

  @regression
  Scenario: A product can be added to the cart
    When I add a product to the cart
    And I open my cart
    Then my cart should contain the product

  @regression
  Scenario: A shopper can place an order
    When I add a product to the cart
    And I open my cart
    And I place an order
    Then my order should be confirmed
