@push @smoke
Feature: Transaction approval by push notification

  Scenario: Approve a pending transaction
    Given the app is restarted with an activated account
    And the user logs in with a valid PIN
    When a test transaction is created
    And the user opens the push notification
    And the user approves the transaction with a valid PIN
    Then the transaction is confirmed as successful
