---
title: Native
slug: formats/native
---

`NativeAd` renders a template with headline, body, media, call to action, ad
attribution and SDK-managed AdChoices. The layout takes up space after an ad
loads. Use `adLabel` for localized ad attribution.

```tsx
import { NativeAd } from 'nitro-google-mobile-ads'

<NativeAd adUnitId={nativeAdUnitId} onAdFailedToLoad={console.warn} />
```

## Example app

Open the [Example app](https://github.com/kazutoyo/nitro-google-mobile-ads/tree/main/example) and wait for **Native ad loaded**. The native ad appears below the format buttons, above the anchored banner.

<img src="./images/banner-native.webp" alt="iOS Example with the native test ad below the format buttons" width="440" height="957" loading="lazy" decoding="async" />

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Native | `ca-app-pub-3940256099942544/3986624511` | `ca-app-pub-3940256099942544/2247696110` |
