# nitro-google-mobile-ads-ironsource

Optional IronSource mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-ironsource
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { IronSourceMediation } from 'nitro-google-mobile-ads-ironsource'

console.log(IronSourceMediation.adapterVersion)
```
