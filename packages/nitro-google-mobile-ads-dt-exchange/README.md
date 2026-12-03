# nitro-google-mobile-ads-dt-exchange

Optional DTExchange mediation for [nitro-google-mobile-ads](https://github.com/kazutoyo/nitro-google-mobile-ads).

```sh
bun add nitro-google-mobile-ads-dt-exchange
```

Follow the [mediation guide](https://github.com/kazutoyo/nitro-google-mobile-ads/blob/main/packages/nitro-google-mobile-ads/MEDIATION.md) for native setup and AdMob configuration.

```ts
import { DTExchangeMediation } from 'nitro-google-mobile-ads-dt-exchange'

console.log(DTExchangeMediation.adapterVersion)
```
