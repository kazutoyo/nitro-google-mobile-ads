import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/InterstitialAd'

/** A full-screen ad. Each ad shows once; create a new one for the next impression. */
@iOS({ language: 'swift', implementation: { className: 'HybridInterstitialAd' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridInterstitialAd' } })
export declare class InterstitialAd extends HybridObject {
  public constructor(adUnitId: string)
  /** Whether the ad has loaded and has not been shown yet. */
  readonly isLoaded: boolean
  /** Loads the ad. Rejects with the SDK's error message. */
  load(): Promise<void>
  /** Shows the loaded ad and resolves when the user dismisses it. */
  show(): Promise<void>
}
