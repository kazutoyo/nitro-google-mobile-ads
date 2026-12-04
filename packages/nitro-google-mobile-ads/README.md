---
title: Getting started
slug: getting-started
sidebar:
  order: 1
---

Google Mobile Ads (AdMob) for [NitroUI](https://nitro-ui.com) apps: anchored adaptive banners, interstitial, rewarded, rewarded interstitial, app open, native, picture-in-picture and squeezeback ads.

iOS uses the Google Mobile Ads SDK 13.13 or later in the 13.x series through Swift Package Manager. Android uses the [Next-Gen GMA SDK](https://developers.google.com/admob/android/next-gen).

## Install

```sh
bun add nitro-google-mobile-ads
```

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

Initialize the SDK once before you load ads.

```tsx
import { MobileAds } from 'nitro-google-mobile-ads'

MobileAds.setTestDeviceIds(['YOUR_DEVICE_ID'])
await MobileAds.initialize()
```

### Banner

`BannerAd` loads an anchored adaptive banner. It is as wide as the window unless you pass `width`. It takes no space until an ad loads, then sizes itself to the ad.

```tsx
import { BannerAd } from 'nitro-google-mobile-ads'

<BannerAd
  adUnitId="ca-app-pub-3940256099942544/2435281174"
  onAdLoaded={(size) => console.log(size.width, size.height)}
  onAdFailedToLoad={(error) => console.warn(error.message)}
/>
```

It accepts the standard view props, such as `layout` and `style`. Changing `adUnitId` or `width` loads a new ad.

### Interstitial

An ad shows once. Create a new `InterstitialAd` for the next impression.

```ts
import { InterstitialAd } from 'nitro-google-mobile-ads'

const ad = new InterstitialAd('ca-app-pub-3940256099942544/4411468910')
await ad.load()
// later
await ad.show() // resolves when the user closes the ad
```

### Rewarded

`show()` resolves with the reward, or `undefined` if the user closed the ad before earning it.

```ts
import { RewardedAd } from 'nitro-google-mobile-ads'

const ad = new RewardedAd('ca-app-pub-3940256099942544/1712485313')
await ad.load()
const reward = await ad.show()
if (reward) grant(reward.type, reward.amount)
```

`load()` and `show()` reject with the SDK's error message. `show()` throws if the ad has not loaded; check `ad.isLoaded`.

### App open

Load `AppOpenAd` ahead of time and check `isLoaded` when your loading screen
or foreground transition is ready to present the ad. A loaded ad expires after four hours.

```ts
import { AppOpenAd } from 'nitro-google-mobile-ads'

const ad = new AppOpenAd(appOpenAdUnitId)
await ad.load()
// In the app's startup or foreground handler:
if (ad.isLoaded) await ad.show()
```

### Rewarded interstitial

`RewardedInterstitialAd` has the same load, show and reward API as `RewardedAd`.
Explain the reward and offer a way to skip before calling `show()`.

### Native

`NativeAd` renders a template with headline, body, media, call to action, ad
attribution and SDK-managed AdChoices. The layout takes up space after an ad
loads. Use `adLabel` for localized ad attribution.

```tsx
import { NativeAd } from 'nitro-google-mobile-ads'

<NativeAd adUnitId={nativeAdUnitId} onAdFailedToLoad={console.warn} />
```

### Picture-in-picture and squeezeback

`PictureInPictureAd` and `SqueezebackAd` wrap Google's public beta
formats. Call `load()`, retain the instance while the ad is visible, then
call `show()`. The `show()` promise resolves when the ad is dismissed.
Call `hide()` to close it programmatically.

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Banner | `ca-app-pub-3940256099942544/2435281174` | `ca-app-pub-3940256099942544/9214589741` |
| Interstitial | `ca-app-pub-3940256099942544/4411468910` | `ca-app-pub-3940256099942544/1033173712` |
| Rewarded | `ca-app-pub-3940256099942544/1712485313` | `ca-app-pub-3940256099942544/5224354917` |
| App open | `ca-app-pub-3940256099942544/5575463023` | `ca-app-pub-3940256099942544/9257395921` |
| Rewarded interstitial | `ca-app-pub-3940256099942544/6978759866` | `ca-app-pub-3940256099942544/5354046379` |
| Native | `ca-app-pub-3940256099942544/3986624511` | `ca-app-pub-3940256099942544/2247696110` |
| Picture-in-picture | `ca-app-pub-3940256099942544/8810945611` | `ca-app-pub-3940256099942544/9657123429` |
| Squeezeback | `ca-app-pub-3940256099942544/2087358192` | `ca-app-pub-3940256099942544/9983381271` |

On Android, AdMob answers every request with HTTP 403 when the application ID starts with `com.example`, so change it before testing.

## Mediation

Use the [mediation guide](MEDIATION.md) to install the adapters you need and verify them with Ad Inspector.

## Cronet on Android

The Next-Gen SDK depends on the unified `org.chromium.net:cronet`, which duplicates the `cronet-embedded` classes NitroUI already ships. This package excludes the SDK's Cronet and adds `cronet-fallback` at NitroUI's Cronet version. Without `cronet-fallback`, the SDK logs `Cronet was unable to be initialized` and loads no ads.
