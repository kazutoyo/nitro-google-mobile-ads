import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/LiftoffMonetizeMediation'

/** The LiftoffMonetize mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridLiftoffMonetizeMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridLiftoffMonetizeMediation' } })
export declare class LiftoffMonetizeMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
