import { $ } from '@wdio/globals';

// Placeholder accessibility ids: replace with the real ones (Appium Inspector).
export const loginScreen = {
  get pinInput() { return $('~login_pin_input'); },
  get submitButton() { return $('~login_submit_button'); },
};
