# nitro-google-mobile-ads-liftoff-monetize

Optional LiftoffMonetize mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-liftoff-monetize
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { LiftoffMonetizeMediation } from 'nitro-google-mobile-ads-liftoff-monetize'

console.log(LiftoffMonetizeMediation.adapterVersion)
```
