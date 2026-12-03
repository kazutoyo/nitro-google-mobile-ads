# nitro-google-mobile-ads-imobile

Optional IMobile mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-imobile
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { IMobileMediation } from 'nitro-google-mobile-ads-imobile'

console.log(IMobileMediation.adapterVersion)
```
