# =====================================================================
# bdd/features/e2e-purchase-flow.feature        <-- THE MAIN FEATURE
# One complete customer journey, written the way a business person
# would describe it:
#     login -> sort -> add items -> cart -> checkout -> pay -> logout
# It is the Cucumber twin of tests/e2e/purchase-flow.spec.ts
# =====================================================================
@main @smoke
Feature: 5.Ecommerce_Structured_one - customer buys two items end to end

  Scenario: Customer buys the two cheapest items
    Given I am on the login page
    When I log in as "standard_user"
    Then I should be on the "Products" page
    And I should see 6 products

    When I sort the products by "Price (low to high)"
    Then the first product should be "Sauce Labs Onesie"

    When I add "Sauce Labs Onesie" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    Then the cart badge should show 2

    When I open the cart
    Then I should be on the "Your Cart" page
    And the cart should list these items:
      | Sauce Labs Onesie     |
      | Sauce Labs Bike Light |

    When I start the checkout
    Then I should be on the checkout step "Checkout: Your Information"

    When I fill in the checkout form with a generated customer
    And I continue to the overview
    Then I should be on the "Checkout: Overview" page
    And the item total, tax and total should be correct

    When I finish the order
    Then I should be on the "Checkout: Complete!" page
    And I should see the order confirmation "Thank you for your order!"
    And the cart badge should not be shown

    When I go back home
    Then I should be on the "Products" page

    When I log out from the menu
    Then I should be on the login page
