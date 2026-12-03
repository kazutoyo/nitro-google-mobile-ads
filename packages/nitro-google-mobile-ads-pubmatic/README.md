# nitro-google-mobile-ads-pubmatic

Optional PubMatic mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-pubmatic
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { PubMaticMediation } from 'nitro-google-mobile-ads-pubmatic'

console.log(PubMaticMediation.adapterVersion)
```
