# LuxTrust mobile tests (Appium + WebdriverIO + TypeScript)

## Setup (macOS)
1. Install Node.js LTS, Xcode, Android Studio (set ANDROID_HOME) and a JDK.
2. `npm install`
3. `npm install --save-dev appium`, then `npx appium driver install uiautomator2` and `npx appium driver install xcuitest`
4. `cp .env.example .env` and fill it in (test accounts only).
5. `npm run test:android` or `npm run test:ios`

## Before the first run
- Replace the placeholder ids in `tests/screens` and the notification title.
- Each activation code is assumed to be single-use: set a new one per run and per platform.
- The login and push specs need an activated app (run activation first).
- `TRANSACTION_API_URL` must accept a POST that creates a test transaction; add authentication if required.
- Keep the phone unlocked, with notifications enabled for the app.

## BDD (Cucumber)
- Scenarios: `tests/features`. Step code: `tests/steps`. Selectors stay in `tests/screens`.
- Add new feature files to `specs` in `config/wdio.shared.conf.ts`.
- Run by tag: `npm run test:android -- --cucumberOpts.tags="@login"`
- Write behaviour, not taps; never put PINs or codes in feature files.

## How does this project work?
Both platforms can use the same page objects (called screen objects in the project), as well as the same feature files, step definitions and flows. This only works if the app exposes the same identifiers on Android and iOS, and the current ones are placeholders.

### How a test runs

```
    Feature file → Step definition → Flow / Screen object → Appium → Android or iOS
```

The command you choose selects the platform:

| Structure     | Android                | iOS                            |
| :---          | :---                   | :---                           |
| Command       | `npm run test:android` | `npm run test:ios`             |
| Config file   | `wdio.android.conf.ts` | `wdio.ios.conf.ts`             |
| Appium driver | UiAutomator2	         | XCUITest                       |
| App file      | .apk	                 | .ipa (signed for the iPhone)   |

### Shared selectors

In `$('~login_submit_button')`, the ~ means accessibility id. The developers need to expose it as:

- Android: content-desc (contentDescription)
- iOS: accessibilityIdentifier

Ask the Devs to check that this doesn't harm screen readers, since `contentDescription` is read aloud on Android.

### Where the platforms differ

- `support/app.ts`: Android clears the app data, while iOS uninstalls and reinstalls the app. iOS may keep Keychain data after uninstalling, so activation might not start from a clean state. Verify this early.
- `support/notifications.ts`: each platform opens push notifications in its own way.

If one screen behaves differently, handle it inside its screen object, so the scenarios stay unchanged. For example, if the identifiers differ:

```typescript
    get submitButton() {
    return $(driver.isIOS ? '~loginSubmit' : '~login_submit');
    }
```

This example also needs driver imported from `@wdio/globals`.

In practice: get the login scenario passing on Android first, then run the same scenario on iOS. Use a fresh activation code for each platform if codes are single-use.