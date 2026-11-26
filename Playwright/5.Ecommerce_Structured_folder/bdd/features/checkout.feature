# =====================================================================
# features/checkout.feature
# Scenarios for the 3-step checkout.
# =====================================================================
Feature: Checkout

  Background:
    Given I am logged in as the standard user
    And I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    And I open the cart
    And I start the checkout

  Scenario: Checkout form opens
    Then I should be on the checkout step "Checkout: Your Information"

  Scenario Outline: Missing details show an error
    When I fill in first name "<first name>", last name "<last name>" and postal code "<postal code>"
    And I continue to the overview
    Then I should see the error message "<error>"

    Examples:
      | first name | last name | postal code | error                           |
      |            | Kumar     | 636001      | Error: First Name is required   |
      | Asha       |           | 636001      | Error: Last Name is required    |
      | Asha       | Kumar     |             | Error: Postal Code is required  |
      |            |           |             | Error: First Name is required   |

  Scenario: Special characters are accepted
    When I fill in first name "D'Souza", last name "Anne-Marie" and postal code "AB1 2CD"
    And I continue to the overview
    Then I should be on the "Checkout: Overview" page

  Scenario: Cancel on step 1 returns to the cart
    When I cancel the checkout
    Then I should be on the "Your Cart" page

  Scenario: Overview shows items, payment, shipping and correct totals
    When I fill in the checkout form with a generated customer
    And I continue to the overview
    Then I should be on the "Checkout: Overview" page
    And the overview should list these items:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    And the overview should show the payment and shipping information
    And the item total, tax and total should be correct

  Scenario: Cancel on the overview returns to the Products page
    When I fill in the checkout form with a generated customer
    And I continue to the overview
    And I cancel the order overview
    Then I should be on the "Products" page

  @smoke
  Scenario: Order is completed
    When I fill in the checkout form with a generated customer
    And I continue to the overview
    And I finish the order
    Then I should be on the "Checkout: Complete!" page
    And I should see the order confirmation "Thank you for your order!"
    And the cart badge should not be shown

  Scenario: Back Home after the order returns to Products with an empty cart
    When I fill in the checkout form with a generated customer
    And I continue to the overview
    And I finish the order
    And I go back home
    Then I should be on the "Products" page
    And the cart badge should not be shown
