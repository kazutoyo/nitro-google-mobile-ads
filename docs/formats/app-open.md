---
title: App open
slug: formats/app-open
---

Load `AppOpenAd` ahead of time and check `isLoaded` when your loading screen
or foreground transition is ready to present the ad. A loaded ad expires after four hours.

```ts
import { AppOpenAd } from 'nitro-google-mobile-ads'

const ad = new AppOpenAd(appOpenAdUnitId)
await ad.load()
// In the app's startup or foreground handler:
if (ad.isLoaded) await ad.show()
```

## Example app

In the [Example app](https://github.com/kazutoyo/nitro-google-mobile-ads/tree/main/example), tap **Show app open** to preview the full-screen ad that an app can present during startup or foregrounding.

<img src="./images/app-open.webp" alt="Google app open test ad covering the iOS Example screen" width="440" height="957" loading="lazy" decoding="async" />

## Test ad units

| Format | iOS | Android |
|---|---|---|
| App open | `ca-app-pub-3940256099942544/5575463023` | `ca-app-pub-3940256099942544/9257395921` |
