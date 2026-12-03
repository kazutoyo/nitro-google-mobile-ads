import { Android, iOS } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'

export * from '#nitro/NativeAdContentView'

@iOS({ language: 'swift', implementation: { className: 'HybridNativeAdContentView' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridNativeAdContentView' } })
export declare class NativeAdContentView extends View {
  public constructor()
  load(adUnitId: string, adLabel: string): Promise<void>
  clear(): void
}
