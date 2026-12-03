# nitro-google-mobile-ads-moloco

Optional Moloco mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-moloco
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { MolocoMediation } from 'nitro-google-mobile-ads-moloco'

console.log(MolocoMediation.adapterVersion)
```
