# =====================================================================
# features/login.feature
# Plain-English scenarios for the Login page.
#   Feature    = the area being tested
#   Background = steps repeated before EVERY scenario
#   Scenario   = one test
#   Outline    = one test repeated for every row of the Examples table
#   @smoke     = tag, lets us run only the most important scenarios
# =====================================================================
Feature: Login

  Background:
    Given I am on the login page

  @smoke
  Scenario: Standard user logs in successfully
    When I log in as "standard_user"
    Then I should be on the "Products" page

  Scenario: User logs in by pressing Enter
    When I enter the standard username and password and press Enter
    Then I should be on the "Products" page

  @smoke
  Scenario: Locked out user cannot log in
    When I log in as "locked_out_user"
    Then I should see the error message "Epic sadface: Sorry, this user has been locked out."
    And I should be on the login page

  Scenario: Password is hidden while typing
    Then the password field should be hidden

  Scenario Outline: Wrong or missing details show an error
    When I log in with username "<username>" and password "<password>"
    Then I should see the error message "<error>"
    And I should be on the login page

    Examples:
      | username      | password       | error                                                                    |
      |               |                | Epic sadface: Username is required                                       |
      |               | some_password  | Epic sadface: Username is required                                       |
      | standard_user |                | Epic sadface: Password is required                                       |
      | standard_user | wrong_password | Epic sadface: Username and password do not match any user in this service |

  Scenario Outline: Wrong username with the correct password is refused
    When I log in with username "<username>" and the correct password
    Then I should see the error message "Epic sadface: Username and password do not match any user in this service"

    Examples:
      | username        |
      | not_a_real_user |
      | STANDARD_USER   |
      | ' OR 1=1 --     |

  Scenario: Error message can be closed
    When I log in with username "" and password ""
    And I close the error message
    Then the error message should be gone
