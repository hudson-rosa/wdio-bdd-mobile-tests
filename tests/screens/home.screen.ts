import { $ } from '@wdio/globals';

export const homeScreen = {
  get title() { return $('~home_title'); },
};
