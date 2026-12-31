import { driver } from '@wdio/globals';
import { env } from './env';

const appId = () => env(driver.isIOS ? 'IOS_BUNDLE_ID' : 'ANDROID_APP_ID');

export async function restartApp() {
  await driver.terminateApp(appId());
  await driver.activateApp(appId());
}

/** Wipes app data so that activation starts from a clean state. */
export async function resetApp() {
  if (driver.isIOS) {
    await driver.removeApp(appId());
    await driver.installApp(env('IOS_APP'));
  } else {
    await driver.execute('mobile: clearApp', { appId: appId() });
  }
  await driver.activateApp(appId());
}
