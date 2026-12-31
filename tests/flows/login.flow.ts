import { loginScreen } from '../screens/login.screen';
import { env } from '../support/env';

export async function login() {
  await loginScreen.pinInput.setValue(env('TEST_PIN'));
  await loginScreen.submitButton.click();
}
