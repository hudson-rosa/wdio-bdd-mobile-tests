import { $ } from '@wdio/globals';

export const activationScreen = {
  get startButton() { return $('~activation_start_button'); },
  get codeInput() { return $('~activation_code_input'); },
  get newPinInput() { return $('~activation_new_pin_input'); },
  get confirmPinInput() { return $('~activation_confirm_pin_input'); },
  get submitButton() { return $('~activation_submit_button'); },
};
