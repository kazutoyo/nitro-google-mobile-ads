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

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Squeezeback | `ca-app-pub-3940256099942544/2087358192` | `ca-app-pub-3940256099942544/9983381271` |
