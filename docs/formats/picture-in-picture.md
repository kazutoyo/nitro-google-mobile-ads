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

## Example app

In the [Example app](https://github.com/kazutoyo/nitro-google-mobile-ads/tree/main/example), open **Ad Inspector and overlay tests**, then tap **Show picture-in-picture**. Use **Hide overlay** to dismiss it from the app.

<img src="./images/picture-in-picture.webp" alt="Google picture-in-picture test ad floating over the iOS Example controls" width="440" height="957" loading="lazy" decoding="async" />

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Picture-in-picture | `ca-app-pub-3940256099942544/8810945611` | `ca-app-pub-3940256099942544/9657123429` |
