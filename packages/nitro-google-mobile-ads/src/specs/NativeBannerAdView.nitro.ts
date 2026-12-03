import { Android, iOS } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'

export * from '#nitro/NativeBannerAdView'

/** The size of a loaded banner, in points. */
export interface BannerAdSize {
  width: number
  height: number
}

/** A view that shows an anchored adaptive banner. */
@iOS({ language: 'swift', implementation: { className: 'HybridNativeBannerAdView' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridNativeBannerAdView' } })
export declare class NativeBannerAdView extends View {
  public constructor()
  /** Loads a banner `width` points wide; `0` uses the window width. Resolves with the banner's size. */
  load(adUnitId: string, width: number): Promise<BannerAdSize>
}
