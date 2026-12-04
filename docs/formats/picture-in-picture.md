---
title: Picture-in-picture
slug: formats/picture-in-picture
---

PictureInPictureAd wraps the picture-in-picture beta format. Keep the ad instance while the ad is visible. The `show()` promise resolves when the ad is dismissed. Call `hide()` to close it programmatically.

```ts
import { PictureInPictureAd } from 'nitro-google-mobile-ads'

const ad = new PictureInPictureAd(adUnitId)
await ad.load()
await ad.show()
```

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Picture-in-picture | `ca-app-pub-3940256099942544/8810945611` | `ca-app-pub-3940256099942544/9657123429` |
