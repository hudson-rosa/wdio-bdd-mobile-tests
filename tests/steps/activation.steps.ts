import { Given, When } from '@wdio/cucumber-framework';
import { activationScreen } from '../screens/activation.screen';
import { resetApp } from '../support/app';
import { env } from '../support/env';

Given('the app has no activated account', async () => {
  env('ACTIVATION_CODE'); // fail before wiping the app
  env('TEST_PIN');
  await resetApp();
});

When('the user activates the account with a valid code and PIN', async () => {
  await activationScreen.startButton.click();
  await activationScreen.codeInput.setValue(env('ACTIVATION_CODE'));
  await activationScreen.newPinInput.setValue(env('TEST_PIN'));
  await activationScreen.confirmPinInput.setValue(env('TEST_PIN'));
  await activationScreen.submitButton.click();
});
