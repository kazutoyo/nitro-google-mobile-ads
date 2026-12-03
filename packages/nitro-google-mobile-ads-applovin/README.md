# nitro-google-mobile-ads-applovin

AppLovin mediation for [nitro-google-mobile-ads](../nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-applovin
```

Rebuild the native app. The package links these adapters:

| Platform | Adapter | Source |
|---|---|---|
| Android | `com.google.ads.mediation:applovin:13.7.1.0` | Google Maven |
| iOS | `13.7.1.0` (SPM tag `13.7.100`) | `googleads/googleads-mobile-ios-mediation-applovin` |

`AppLovinMediation.adapterVersion` reports the adapter linked into the app, or `undefined` if it is missing:

```ts
import { AppLovinMediation } from 'nitro-google-mobile-ads-applovin'

console.log(AppLovinMediation.adapterVersion) // "13.7.1" on Android, "13.7.100" on iOS
```

Set up AppLovin as an ad source in the AdMob console. See Google's guides for [Android](https://developers.google.com/admob/android/next-gen/mediation/applovin) and [iOS](https://developers.google.com/admob/ios/mediation/applovin).
