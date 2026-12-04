import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/MobileAdsConsent'

export type ConsentStatus = 'unknown' | 'required' | 'notRequired' | 'obtained'
export type PrivacyOptionsRequirement = 'unknown' | 'required' | 'notRequired'
export type DebugGeography = 'disabled' | 'eea' | 'regulatedUsState' | 'other'

export interface ConsentInfo {
  status: ConsentStatus
  canRequestAds: boolean
  isConsentFormAvailable: boolean
  privacyOptionsRequirement: PrivacyOptionsRequirement
}

export interface ConsentDebugSettings {
  geography?: DebugGeography
  testDeviceIds?: string[]
}

export interface ConsentRequestOptions {
  tagForUnderAgeOfConsent?: boolean
  debugSettings?: ConsentDebugSettings
}

@iOS({ language: 'swift', implementation: { className: 'HybridMobileAdsConsent' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridMobileAdsConsent' } })
export declare class MobileAdsConsent extends HybridObject {
  static getConsentInfo(): Promise<ConsentInfo>
  static requestConsentInfoUpdate(options: ConsentRequestOptions): Promise<ConsentInfo>
  static showConsentFormIfRequired(): Promise<ConsentInfo>
  static showPrivacyOptionsForm(): Promise<ConsentInfo>
  static resetConsent(): Promise<ConsentInfo>
}
