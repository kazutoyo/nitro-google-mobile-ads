import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/MobileAds'

/** The Google Mobile Ads SDK. */
@iOS({ language: 'swift', implementation: { className: 'HybridMobileAds' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridMobileAds' } })
export declare class MobileAds extends HybridObject {
  /** Starts the SDK. Call it once before loading ads. */
  static initialize(): Promise<void>
  /** Opens Ad Inspector on a registered test device. Resolves when it closes. */
  static openAdInspector(): Promise<void>
  /** Devices that receive test ads. The SDK logs a device's ID when it loads an ad. */
  static setTestDeviceIds(ids: string[]): void
}
