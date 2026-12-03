# nitro-google-mobile-ads-mytarget

Optional MyTarget mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-mytarget
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { MyTargetMediation } from 'nitro-google-mobile-ads-mytarget'

console.log(MyTargetMediation.adapterVersion)
```
