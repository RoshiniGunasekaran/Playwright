# =====================================================================
# features/inventory.feature
# Scenarios for the Products page: list, sorting, product details.
# =====================================================================
Feature: Products page

  Background:
    Given I am logged in as the standard user

  @smoke
  Scenario: All six products are shown
    Then I should see 6 products

  Scenario: Every product has its own image
    Then every product should have its own image

  Scenario: Products are sorted A to Z by default
    Then the products should be sorted by "Name (A to Z)"

  Scenario Outline: Products can be sorted
    When I sort the products by "<sort option>"
    Then the products should be sorted by "<sort option>"

    Examples:
      | sort option         |
      | Name (Z to A)       |
      | Name (A to Z)       |
      | Price (low to high) |
      | Price (high to low) |

  Scenario Outline: Product details page opens
    When I open the details of "<product>"
    Then I should see the product details for "<product>"

    Examples:
      | product                           |
      | Sauce Labs Backpack               |
      | Sauce Labs Bike Light             |
      | Sauce Labs Bolt T-Shirt           |
      | Sauce Labs Fleece Jacket          |
      | Sauce Labs Onesie                 |
      | Test.allTheThings() T-Shirt (Red) |

  Scenario: Back to products returns to the product list
    When I open the details of "Sauce Labs Backpack"
    And I go back to the products
    Then I should be on the "Products" page
