Feature: Demoblaze navigation bar
  As a returning shopper
  I want to log in from the navigation bar
  So that the store knows who I am

  # Test data: testdata/header.json, keyed by scenario name.

  Background:
    Given I am on the Demoblaze home page

  @regression
  Scenario: A registered shopper can log in
    Given I am a registered shopper
    When I log in
    Then I should be greeted by name
