# nitro-google-mobile-ads-bidmachine

Optional BidMachine mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-bidmachine
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { BidMachineMediation } from 'nitro-google-mobile-ads-bidmachine'

console.log(BidMachineMediation.adapterVersion)
```
