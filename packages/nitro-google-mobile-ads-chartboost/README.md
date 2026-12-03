# nitro-google-mobile-ads-chartboost

Optional Chartboost mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-chartboost
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { ChartboostMediation } from 'nitro-google-mobile-ads-chartboost'

console.log(ChartboostMediation.adapterVersion)
```
