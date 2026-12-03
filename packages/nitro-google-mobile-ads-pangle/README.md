# nitro-google-mobile-ads-pangle

Optional Pangle mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-pangle
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { PangleMediation } from 'nitro-google-mobile-ads-pangle'

console.log(PangleMediation.adapterVersion)
```
