import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/BigoMediation'

/** The Bigo mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridBigoMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridBigoMediation' } })
export declare class BigoMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
