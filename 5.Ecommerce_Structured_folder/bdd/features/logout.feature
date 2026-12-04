# =====================================================================
# features/logout.feature
# Scenarios for logging out and for pages that need a login.
# =====================================================================
Feature: Logout and access control

  @smoke
  Scenario: User logs out from the menu
    Given I am logged in as the standard user
    When I log out from the menu
    Then I should be on the login page
    And the login fields should be empty

  Scenario: Products page cannot be opened after logout
    Given I am logged in as the standard user
    When I log out from the menu
    And I open "/inventory.html" without logging in
    Then I should see a message that I must log in first

  Scenario Outline: Pages are blocked when the user is not logged in
    When I open "<page>" without logging in
    Then I should see a message that I must log in first

    Examples:
      | page                    |
      | /inventory.html         |
      | /cart.html              |
      | /checkout-step-one.html |
      | /checkout-step-two.html |
      | /checkout-complete.html |
