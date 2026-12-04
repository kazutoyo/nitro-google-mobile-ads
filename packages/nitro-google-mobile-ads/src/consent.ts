import { useEffect, useSyncExternalStore } from 'react'
import { MobileAdsConsent, type ConsentInfo, type ConsentRequestOptions } from './specs/MobileAdsConsent.nitro'

export type {
  ConsentDebugSettings,
  ConsentInfo,
  ConsentRequestOptions,
  ConsentStatus,
  DebugGeography,
  PrivacyOptionsRequirement,
} from './specs/MobileAdsConsent.nitro'

const errorCodes = ['internal', 'misconfiguration', 'network', 'invalidOperation', 'formUnavailable', 'timeout', 'unknown'] as const
export type ConsentErrorCode = (typeof errorCodes)[number]

export class ConsentError extends Error {
  constructor(readonly code: ConsentErrorCode, message: string, cause: unknown) {
    super(message, { cause })
    this.name = 'ConsentError'
  }
}

let snapshot: ConsentInfo | undefined
const listeners = new Set<() => void>()
let pending: Promise<unknown> = Promise.resolve()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

function getSnapshot() {
  return snapshot
}

// Serialize SDK operations so a consent refresh and a privacy form cannot overlap.
function run(operation: () => Promise<ConsentInfo>): Promise<ConsentInfo> {
  const result = pending.then(async () => {
    let info: ConsentInfo
    try {
      info = await operation()
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause)
      const match = /\[UMP:(\w+)\]\s*/.exec(message)
      const code = errorCodes.find(value => value === match?.[1]) ?? 'unknown'
      throw new ConsentError(code, message.replace(/\[UMP:\w+\]\s*/, ''), cause)
    }
    snapshot = info
    listeners.forEach(listener => listener())
    return info
  })
  pending = result.catch(() => undefined)
  return result
}

let gathering: Promise<ConsentInfo> | undefined

/** Refreshes consent for this app launch and presents a form if required. */
export function gatherConsent(options: ConsentRequestOptions = {}): Promise<ConsentInfo> {
  gathering ??= run(async () => {
    await MobileAdsConsent.requestConsentInfoUpdate(options)
    return MobileAdsConsent.showConsentFormIfRequired()
  }).finally(() => { gathering = undefined })
  return gathering
}

export function getConsentInfo(): Promise<ConsentInfo> {
  return run(() => MobileAdsConsent.getConsentInfo())
}

export function requestConsentInfoUpdate(options: ConsentRequestOptions = {}): Promise<ConsentInfo> {
  return run(() => MobileAdsConsent.requestConsentInfoUpdate(options))
}

export function showConsentFormIfRequired(): Promise<ConsentInfo> {
  return run(() => MobileAdsConsent.showConsentFormIfRequired())
}

export function showPrivacyOptionsForm(): Promise<ConsentInfo> {
  return run(() => MobileAdsConsent.showPrivacyOptionsForm())
}

/** Clears stored consent in debug builds. Release builds return the current state. */
export function resetConsent(): Promise<ConsentInfo> {
  return run(() => MobileAdsConsent.resetConsent())
}

export function useConsentInfo(): ConsentInfo | undefined {
  const info = useSyncExternalStore(subscribe, getSnapshot)
  useEffect(() => {
    if (!getSnapshot()) void getConsentInfo().catch(() => undefined)
  }, [])
  return info
}
