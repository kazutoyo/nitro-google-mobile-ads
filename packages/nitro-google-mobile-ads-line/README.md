# nitro-google-mobile-ads-line

Optional Line mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-line
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { LineMediation } from 'nitro-google-mobile-ads-line'

console.log(LineMediation.adapterVersion)
```
