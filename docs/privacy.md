---
title: Privacy and consent
slug: privacy
---

Use Google's User Messaging Platform (UMP) to gather consent for ad requests on iOS and Android. In AdMob, publish the messages for your app under **Privacy & messaging** and configure the app ID as described in [Getting started](/getting-started). The SDK uses the configured message and the user's region to decide whether it needs to present a form.

## Gather consent before requesting ads

Call this once each app launch after the app has a screen that can present the form. If the refresh fails, read the SDK's current state to check whether it can use a prior consent decision.

```ts
import { gatherConsent, getConsentInfo, MobileAds } from 'nitro-google-mobile-ads'

let info
try {
  info = await gatherConsent()
} catch (error) {
  console.warn('Consent update failed', error)
  info = await getConsentInfo()
}

if (info.canRequestAds) {
  await MobileAds.initialize()
  // Load ads here.
}
```

Call `requestConsentInfoUpdate()` and then `showConsentFormIfRequired()` if your UI needs to control when the form appears. Pass `tagForUnderAgeOfConsent` when applicable. This flag applies to the UMP request. Configure the equivalent setting separately for ad requests.

## Let users review their choices

Use `useConsentInfo()` to observe the current UMP state. Provide a visible privacy options entry whenever `info?.privacyOptionsRequirement === 'required'`. Call `showPrivacyOptionsForm()` from that entry and use the returned state to decide whether new ad requests can proceed.

## Test the consent flow

Use `debugSettings: { geography: 'eea', testDeviceIds: ['YOUR_UMP_TEST_DEVICE_ID'] }` with `gatherConsent()` on a test device and an app ID with a published message. `resetConsent()` clears the UMP decision on debug builds. `ConsentError.code` identifies SDK failures across platforms, and `cause` preserves the native rejection.

The Example's **Privacy and consent** screen can inspect the state, request consent and, when required, open privacy options. Its public Google demo ID lets you exercise the API. To verify message presentation and changing a choice, configure an AdMob app ID with a published message.

[Google's iOS UMP guide](https://developers.google.com/admob/ios/privacy) · [Google's Android UMP guide](https://developers.google.com/admob/android/privacy)
