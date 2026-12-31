import { shared } from './wdio.shared.conf';

export const config: WebdriverIO.Config = {
  ...shared,
  capabilities: [{
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:app': process.env.IOS_APP,
    'appium:udid': process.env.IOS_UDID,
    'appium:xcodeOrgId': process.env.APPLE_TEAM_ID,
    'appium:xcodeSigningId': 'Apple Development',
    'appium:noReset': true,
  }],
};
