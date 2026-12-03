import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/DTExchangeMediation'

/** The DTExchange mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridDTExchangeMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridDTExchangeMediation' } })
export declare class DTExchangeMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
