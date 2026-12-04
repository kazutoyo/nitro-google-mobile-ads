---
title: Interstitial
slug: formats/interstitial
---

An ad shows once. Create a new `InterstitialAd` for the next impression.

```ts
import { InterstitialAd } from 'nitro-google-mobile-ads'

const ad = new InterstitialAd('ca-app-pub-3940256099942544/4411468910')
await ad.load()
// later
await ad.show() // resolves when the user closes the ad
```

## Example app

In the [Example app](https://github.com/kazutoyo/nitro-google-mobile-ads/tree/main/example), tap **Show interstitial**. The test ad covers the app until you close it.

<img src="./images/interstitial.webp" alt="Google interstitial test ad filling the iOS Example screen" width="440" height="957" loading="lazy" decoding="async" />

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Interstitial | `ca-app-pub-3940256099942544/4411468910` | `ca-app-pub-3940256099942544/1033173712` |
