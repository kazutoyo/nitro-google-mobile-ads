import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/RewardedAd'

/** The reward a user earned by watching a rewarded ad. */
export interface EarnedReward {
  type: string
  amount: number
}

/** A full-screen ad that rewards the user. Each ad shows once; create a new one for the next impression. */
@iOS({ language: 'swift', implementation: { className: 'HybridRewardedAd' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridRewardedAd' } })
export declare class RewardedAd extends HybridObject {
  public constructor(adUnitId: string)
  /** Whether the ad has loaded and has not been shown yet. */
  readonly isLoaded: boolean
  /** Loads the ad. Rejects with the SDK's error message. */
  load(): Promise<void>
  /** Shows the loaded ad. Resolves on dismissal with the earned reward, or `undefined` if the user closed it early. */
  show(): Promise<EarnedReward | undefined>
}
