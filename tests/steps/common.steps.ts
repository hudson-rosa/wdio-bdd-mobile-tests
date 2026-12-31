import { Given, Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import { login } from '../flows/login.flow';
import { homeScreen } from '../screens/home.screen';
import { restartApp } from '../support/app';

Given('the app is restarted with an activated account', async () => {
  await restartApp();
});

// "Given", "When" and "And" all match this definition.
When('the user logs in with a valid PIN', async () => {
  await login();
});

Then('the home screen is displayed', async () => {
  await expect(homeScreen.title).toBeDisplayed();
});
