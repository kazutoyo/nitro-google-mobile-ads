# nitro-google-mobile-ads-mintegral

Optional Mintegral mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-mintegral
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { MintegralMediation } from 'nitro-google-mobile-ads-mintegral'

console.log(MintegralMediation.adapterVersion)
```
