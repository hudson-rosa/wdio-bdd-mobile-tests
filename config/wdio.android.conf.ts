import { shared } from './wdio.shared.conf';

export const config: WebdriverIO.Config = {
  ...shared,
  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:app': process.env.ANDROID_APP,
    'appium:noReset': true, // keep the activated account between specs
    'appium:autoGrantPermissions': true,
  }],
};
