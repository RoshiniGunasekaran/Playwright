# =====================================================================
# features/cart.feature
# Scenarios for adding/removing items and the cart page.
# =====================================================================
Feature: Shopping cart

  Background:
    Given I am logged in as the standard user

  Scenario: Cart starts empty
    Then the cart badge should not be shown

  @smoke
  Scenario: Adding an item shows the badge and a Remove button
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show 1
    And the button for "Sauce Labs Backpack" should be "Remove"

  Scenario: Adding three items shows badge 3
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    And I add "Sauce Labs Bolt T-Shirt" to the cart
    Then the cart badge should show 3

  Scenario: Removing an item on the Products page lowers the badge
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    And I remove "Sauce Labs Backpack" on the Products page
    Then the cart badge should show 1
    And the button for "Sauce Labs Backpack" should be "Add to cart"

  Scenario: Removing the only item removes the badge
    When I add "Sauce Labs Backpack" to the cart
    And I remove "Sauce Labs Backpack" on the Products page
    Then the cart badge should not be shown

  @smoke
  Scenario: Cart page lists the added items
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    And I open the cart
    Then I should be on the "Your Cart" page
    And the cart should list these items:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |

  Scenario: Item can be removed on the cart page
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    And I open the cart
    And I remove "Sauce Labs Backpack" on the cart page
    Then the cart should list these items:
      | Sauce Labs Bike Light |
    And the cart badge should show 1

  Scenario: Empty cart page shows no items
    When I open the cart
    Then the cart should be empty

  Scenario: Continue Shopping returns to the Products page
    When I open the cart
    And I continue shopping
    Then I should be on the "Products" page

  Scenario: Cart keeps its items after a refresh
    When I add "Sauce Labs Backpack" to the cart
    And I open the cart
    And I refresh the page
    Then the cart should list these items:
      | Sauce Labs Backpack |
