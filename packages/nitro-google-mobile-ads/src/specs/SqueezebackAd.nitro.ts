import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/SqueezebackAd'

/** An ad that insets the current screen and fills the surrounding space. Uses the Google Mobile Ads beta API. */
@iOS({ language: 'swift', implementation: { className: 'HybridSqueezebackAd' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridSqueezebackAd' } })
export declare class SqueezebackAd extends HybridObject {
  public constructor(adUnitId: string)
  readonly isLoaded: boolean
  load(): Promise<void>
  /** Presents the ad. Resolves when the ad is hidden or dismissed. */
  show(): Promise<void>
  /** Hides the overlay and ends the current impression. */
  hide(): void
}
