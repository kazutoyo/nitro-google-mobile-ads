import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/MobileAds'

export type MaxAdContentRating = 'G' | 'PG' | 'T' | 'MA'

export interface RequestConfiguration {
  testDeviceIds?: string[]
  tagForChildDirectedTreatment?: boolean
  tagForUnderAgeOfConsent?: boolean
  maxAdContentRating?: MaxAdContentRating
}

export interface AdapterInitializationStatus {
  adapterClassName: string
  isReady: boolean
  description: string
  latency: number
}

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
  /** Updates the provided settings for subsequent ad requests. */
  static setRequestConfiguration(configuration: RequestConfiguration): void
  /** Reads the SDK's reports after initialize() has resolved. Latencies are in milliseconds. */
  static getAdapterInitializationStatuses(): AdapterInitializationStatus[]
}
