@login @smoke
Feature: Login

  Scenario: Log in with a valid PIN
    Given the app is restarted with an activated account
    When the user logs in with a valid PIN
    Then the home screen is displayed
