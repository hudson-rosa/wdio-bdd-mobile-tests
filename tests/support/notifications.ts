import { $, driver } from '@wdio/globals';

// Adjust to the real notification title.
const TITLE = 'LuxTrust';

export async function openPushNotification() {
  if (driver.isAndroid) {
    await driver.openNotifications();
    await $(`android=new UiSelector().textContains("${TITLE}")`).click();
    return;
  }
  // iOS: the banner belongs to SpringBoard, not to the app. Verify on your iOS version.
  await driver.updateSettings({ defaultActiveApplication: 'com.apple.springboard' });
  try {
    await $(`-ios predicate string:label CONTAINS[c] "${TITLE}" AND name == "NotificationShortLookView"`).click();
  } finally {
    await driver.updateSettings({ defaultActiveApplication: 'auto' });
  }
}
