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

## Test ad units

| Format | iOS | Android |
|---|---|---|
| Native | `ca-app-pub-3940256099942544/3986624511` | `ca-app-pub-3940256099942544/2247696110` |
