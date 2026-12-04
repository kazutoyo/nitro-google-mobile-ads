---
title: Rewarded
slug: formats/rewarded
---

`show()` resolves with the reward, or `undefined` if the user closed the ad before earning it.

```ts
import { RewardedAd } from 'nitro-google-mobile-ads'

const ad = new RewardedAd('ca-app-pub-3940256099942544/1712485313')
await ad.load()
const reward = await ad.show()
if (reward) grant(reward.type, reward.amount)
```

`load()` and `show()` reject with the SDK's error message. `show()` throws if the ad has not loaded; check `ad.isLoaded`.

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Rewarded | `ca-app-pub-3940256099942544/1712485313` | `ca-app-pub-3940256099942544/5224354917` |
