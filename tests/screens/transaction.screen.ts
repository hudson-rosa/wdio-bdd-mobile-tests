import { $ } from '@wdio/globals';

export const transactionScreen = {
  get details() { return $('~transaction_details'); },
  get approveButton() { return $('~transaction_approve_button'); },
  get pinInput() { return $('~transaction_pin_input'); },
  get confirmButton() { return $('~transaction_confirm_button'); },
  get successMessage() { return $('~transaction_success_message'); },
};
