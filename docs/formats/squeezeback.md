---
title: Squeezeback
slug: formats/squeezeback
---

SqueezebackAd wraps the squeezeback beta format. Keep the ad instance while the ad is visible. The `show()` promise resolves when the ad is dismissed. Call `hide()` to close it programmatically.

```ts
import { SqueezebackAd } from 'nitro-google-mobile-ads'

const ad = new SqueezebackAd(adUnitId)
await ad.load()
await ad.show()
```

## Example app

In the [Example app](https://github.com/kazutoyo/nitro-google-mobile-ads/tree/main/example), open **Ad Inspector and overlay tests**, then tap **Show squeezeback**. Use **Hide overlay** to dismiss it from the app.

<img src="./images/squeezeback.webp" alt="Google squeezeback test ad above the resized iOS Example screen" width="440" height="957" loading="lazy" decoding="async" />

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Squeezeback | `ca-app-pub-3940256099942544/2087358192` | `ca-app-pub-3940256099942544/9983381271` |
