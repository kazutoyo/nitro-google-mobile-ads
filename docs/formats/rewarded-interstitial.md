---
title: Rewarded interstitial
slug: formats/rewarded-interstitial
---

`RewardedInterstitialAd` has the same load, show and reward API as `RewardedAd`.
Explain the reward and offer a way to skip before calling `show()`.

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Rewarded interstitial | `ca-app-pub-3940256099942544/6978759866` | `ca-app-pub-3940256099942544/5354046379` |

## Load and present the ad

```ts
import { RewardedInterstitialAd } from 'nitro-google-mobile-ads'

const ad = new RewardedInterstitialAd(adUnitId)
await ad.load()
// After the user has seen the reward description and had a chance to skip:
const reward = await ad.show()
if (reward) grant(reward.type, reward.amount)
```
