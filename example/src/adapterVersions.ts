import { AppLovinMediation } from 'nitro-google-mobile-ads-applovin'
import { BidMachineMediation } from 'nitro-google-mobile-ads-bidmachine'
import { BigoMediation } from 'nitro-google-mobile-ads-bigo'
import { ChartboostMediation } from 'nitro-google-mobile-ads-chartboost'
import { DTExchangeMediation } from 'nitro-google-mobile-ads-dt-exchange'
import { IMobileMediation } from 'nitro-google-mobile-ads-imobile'
import { InMobiMediation } from 'nitro-google-mobile-ads-inmobi'
import { IronSourceMediation } from 'nitro-google-mobile-ads-ironsource'
import { LiftoffMonetizeMediation } from 'nitro-google-mobile-ads-liftoff-monetize'
import { LineMediation } from 'nitro-google-mobile-ads-line'
import { MaioMediation } from 'nitro-google-mobile-ads-maio'
import { MetaMediation } from 'nitro-google-mobile-ads-meta'
import { MintegralMediation } from 'nitro-google-mobile-ads-mintegral'
import { MolocoMediation } from 'nitro-google-mobile-ads-moloco'
import { MyTargetMediation } from 'nitro-google-mobile-ads-mytarget'
import { PangleMediation } from 'nitro-google-mobile-ads-pangle'
import { PubMaticMediation } from 'nitro-google-mobile-ads-pubmatic'
import { UnityMediation } from 'nitro-google-mobile-ads-unity'

export function adapterVersions(): Record<string, string | undefined> {
  return {
    'applovin': AppLovinMediation.adapterVersion,
    'bidmachine': BidMachineMediation.adapterVersion,
    'bigo': BigoMediation.adapterVersion,
    'chartboost': ChartboostMediation.adapterVersion,
    'dt-exchange': DTExchangeMediation.adapterVersion,
    'imobile': IMobileMediation.adapterVersion,
    'inmobi': InMobiMediation.adapterVersion,
    'ironsource': IronSourceMediation.adapterVersion,
    'liftoff-monetize': LiftoffMonetizeMediation.adapterVersion,
    'line': LineMediation.adapterVersion,
    'maio': MaioMediation.adapterVersion,
    'meta': MetaMediation.adapterVersion,
    'mintegral': MintegralMediation.adapterVersion,
    'moloco': MolocoMediation.adapterVersion,
    'mytarget': MyTargetMediation.adapterVersion,
    'pangle': PangleMediation.adapterVersion,
    'pubmatic': PubMaticMediation.adapterVersion,
    'unity': UnityMediation.adapterVersion,
  }
}
