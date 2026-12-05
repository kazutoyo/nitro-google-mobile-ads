---
title: Getting started
slug: getting-started
sidebar:
  order: 1
---

Google Mobile Ads (AdMob) for [NitroUI](https://nitro-ui.com) apps: anchored adaptive banners, interstitial, rewarded, rewarded interstitial, app open, native, picture-in-picture and squeezeback ads.

iOS uses the Google Mobile Ads SDK 13.13 or later in the 13.x series through Swift Package Manager. Android uses the [Next-Gen GMA SDK](https://developers.google.com/admob/android/next-gen).

> This is a community project. It is not affiliated with, endorsed by, or sponsored by Google. Google Mobile Ads and AdMob are trademarks of Google LLC.

## Requirements

- NitroUI 0.3.0 or later (`nitro-ui-renderer`)
- `nitro-core` 1.0.0-alpha.nightly.137 or later

NitroUI and `nitro-core` are pre-release, so this package is too. Expect breaking changes in minor versions until 1.0.

## Install

```sh
bun add nitro-google-mobile-ads
```

Use the same standard Bun install layout as the [Example app](https://github.com/kazutoyo/nitro-google-mobile-ads/tree/main/example). The iOS Swift packages resolve Nitro dependencies from sibling directories.

The NitroUI CLI finds the module because it is an app dependency with a `nitro.json`. Run `bun run nitro-ui prepare` if you skipped `postinstall`, then rebuild the native app.

Add your AdMob app ID to both native projects.

`ios/NitroUI/Info.plist`:

```xml
<key>GADApplicationIdentifier</key>
<string>ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy</string>
```

Add the `SKAdNetworkItems` list from [Google's iOS guide](https://developers.google.com/admob/ios/quick-start#update_your_infoplist) to the same file.

`android/app/src/main/AndroidManifest.xml`, inside `<application>`:

```xml
<meta-data
  android:name="com.google.android.gms.ads.APPLICATION_ID"
  android:value="ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy" />
```

## Usage

For production ads, follow the [user consent guide](https://kazutoyo.github.io/nitro-google-mobile-ads/privacy/) and check UMP’s `canRequestAds` before initializing the SDK or requesting ads. To try the SDK with test ads, initialize it once before loading ads.

```tsx
import { MobileAds } from 'nitro-google-mobile-ads'

MobileAds.setTestDeviceIds(['YOUR_DEVICE_ID'])
await MobileAds.initialize()
```

## Request configuration

Use `MobileAds.setRequestConfiguration()` before loading ads to set test devices, a maximum ad content rating, or an appropriate age-treatment flag. It updates only the fields you supply. `setTestDeviceIds()` updates just the test device list.

```ts
MobileAds.setRequestConfiguration({ maxAdContentRating: 'PG' })
```

After initialization, `MobileAds.getAdapterInitializationStatuses()` returns readiness, latency in milliseconds, and the SDK description for each reported adapter. This list depends on the app’s AdMob configuration.

## Ad formats

- [Banner](https://kazutoyo.github.io/nitro-google-mobile-ads/formats/banner/)
- [Interstitial](https://kazutoyo.github.io/nitro-google-mobile-ads/formats/interstitial/)
- [Rewarded](https://kazutoyo.github.io/nitro-google-mobile-ads/formats/rewarded/)
- [Rewarded interstitial](https://kazutoyo.github.io/nitro-google-mobile-ads/formats/rewarded-interstitial/)
- [App open](https://kazutoyo.github.io/nitro-google-mobile-ads/formats/app-open/)
- [Native](https://kazutoyo.github.io/nitro-google-mobile-ads/formats/native/)
- [Picture-in-picture](https://kazutoyo.github.io/nitro-google-mobile-ads/formats/picture-in-picture/)
- [Squeezeback](https://kazutoyo.github.io/nitro-google-mobile-ads/formats/squeezeback/)

## Mediation

Use the [mediation guide](MEDIATION.md) to install the adapters you need and verify them with Ad Inspector.

## Cronet on Android

The Next-Gen SDK depends on the unified `org.chromium.net:cronet`, which duplicates the `cronet-embedded` classes NitroUI already ships. This package excludes the SDK's Cronet and adds `cronet-fallback` at NitroUI's Cronet version. Without `cronet-fallback`, the SDK logs `Cronet was unable to be initialized` and loads no ads.
