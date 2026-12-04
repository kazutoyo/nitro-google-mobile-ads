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

## Test ad units

| Format | iOS | Android |
|---|---|---|
| App open | `ca-app-pub-3940256099942544/5575463023` | `ca-app-pub-3940256099942544/9257395921` |
