import { Android, iOS, type HybridObject } from 'nitro-core'

import type { EarnedReward } from './RewardedAd.nitro'

export * from '#nitro/RewardedInterstitialAd'

/** A rewarded ad for a natural transition. Give the user an opt-out before showing it. Each ad shows once; create a new one for the next impression. */
@iOS({ language: 'swift', implementation: { className: 'HybridRewardedInterstitialAd' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridRewardedInterstitialAd' } })
export declare class RewardedInterstitialAd extends HybridObject {
  public constructor(adUnitId: string)
  /** Whether the ad has loaded and has not been shown yet. */
  readonly isLoaded: boolean
  /** Loads the ad. Rejects with the SDK's error message. */
  load(): Promise<void>
  /** Shows the loaded ad. Resolves on dismissal with the earned reward, or `undefined` if the user closed it early. */
  show(): Promise<EarnedReward | undefined>
}
