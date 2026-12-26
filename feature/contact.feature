Feature: Demoblaze contact form
  As a visitor
  I want to send the store a question
  So that I can trust it before buying

  # Test data: testdata/contact.json, keyed by scenario name.

  Background:
    Given I am on the Demoblaze home page

  @DMKD-TC-001 @Contact @HappyPath @CON-3
  Scenario: Automated - DMKD-TC-001: Verify visitor can send a message with all fields valid
    When I open the contact form
    Then I should see the email, name and message fields
    When I fill in the contact form
    Then the contact form should show the entered values
    When I send the message
    Then I should see the message confirmation
