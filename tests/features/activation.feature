@activation
Feature: Account activation

  Scenario: Activate an account with a valid code
    Given the app has no activated account
    When the user activates the account with a valid code and PIN
    Then the home screen is displayed
