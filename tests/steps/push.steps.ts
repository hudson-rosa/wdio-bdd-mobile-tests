import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import { transactionScreen } from '../screens/transaction.screen';
import { env } from '../support/env';
import { openPushNotification } from '../support/notifications';
import { triggerTransaction } from '../support/transactions';

When('a test transaction is created', async () => {
  await triggerTransaction();
});

When('the user opens the push notification', async () => {
  await openPushNotification();
  await expect(transactionScreen.details).toBeDisplayed();
});

When('the user approves the transaction with a valid PIN', async () => {
  await transactionScreen.approveButton.click();
  await transactionScreen.pinInput.setValue(env('TEST_PIN'));
  await transactionScreen.confirmButton.click();
});

Then('the transaction is confirmed as successful', async () => {
  await expect(transactionScreen.successMessage).toBeDisplayed();
});
