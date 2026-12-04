---
title: Banner
slug: formats/banner
---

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

## Example app

Open the [Example app](https://github.com/kazutoyo/nitro-google-mobile-ads/tree/main/example) and wait for the ad to load. The anchored adaptive banner appears along the bottom edge.

<img src="./images/banner-native.webp" alt="iOS Example with the AdMob adaptive banner anchored at the bottom of the screen" width="440" height="957" loading="lazy" decoding="async" />

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Banner | `ca-app-pub-3940256099942544/2435281174` | `ca-app-pub-3940256099942544/9214589741` |

## Choose a banner size

The default is `anchored`. Use `size="inline"` inside scrolling content, and optionally pass `maxHeight` in points (minimum 32). `onAdLoaded` reports the rendered size. Pass `width` to constrain adaptive banners to the width of their container.

Fixed sizes are `banner` (320×50), `largeBanner` (320×100), `mediumRectangle` (300×250), `fullBanner` (468×60), and `leaderboard` (728×90).

```tsx
<BannerAd adUnitId={adUnitId} size="inline" width={320} maxHeight={160} />
<BannerAd adUnitId={adUnitId} size="mediumRectangle" />
```
