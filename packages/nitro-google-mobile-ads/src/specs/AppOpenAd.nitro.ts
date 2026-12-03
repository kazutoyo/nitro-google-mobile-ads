import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/AppOpenAd'

/** A full-screen ad for the app’s loading screen or return to foreground. Each ad shows once; create a new one for the next impression. */
@iOS({ language: 'swift', implementation: { className: 'HybridAppOpenAd' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridAppOpenAd' } })
export declare class AppOpenAd extends HybridObject {
  public constructor(adUnitId: string)
  /** Whether a loaded ad is available and less than four hours old. */
  readonly isLoaded: boolean
  /** Loads the ad. Rejects with the SDK's error message. */
  load(): Promise<void>
  /** Shows the loaded ad and resolves when the user dismisses it. */
  show(): Promise<void>
}
