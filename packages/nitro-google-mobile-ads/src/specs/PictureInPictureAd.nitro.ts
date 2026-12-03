import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/PictureInPictureAd'

/** A floating picture-in-picture ad. Uses the Google Mobile Ads beta API. */
@iOS({ language: 'swift', implementation: { className: 'HybridPictureInPictureAd' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridPictureInPictureAd' } })
export declare class PictureInPictureAd extends HybridObject {
  public constructor(adUnitId: string)
  readonly isLoaded: boolean
  load(): Promise<void>
  /** Presents the ad. Resolves when the ad is hidden or dismissed. */
  show(): Promise<void>
  /** Hides the overlay and ends the current impression. */
  hide(): void
}
