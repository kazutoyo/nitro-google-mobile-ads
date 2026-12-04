---
title: Rewarded interstitial
slug: formats/rewarded-interstitial
---

`RewardedInterstitialAd` has the same load, show and reward API as `RewardedAd`.
Explain the reward and offer a way to skip before calling `show()`.

## Example app

In the [Example app](https://github.com/kazutoyo/nitro-google-mobile-ads/tree/main/example), tap **Show rewarded interstitial**, then **Watch ad** on the reward prompt. **Skip** returns to the format list.

| Reward prompt | Full-screen test ad |
| --- | --- |
| <img src="./images/rewarded-interstitial-prompt.webp" alt="iOS Example reward prompt with Watch ad and Skip buttons" width="240" height="522" loading="lazy" decoding="async" /> | <img src="./images/rewarded-interstitial.webp" alt="Google rewarded interstitial test ad after watching it on iOS" width="240" height="522" loading="lazy" decoding="async" /> |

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
