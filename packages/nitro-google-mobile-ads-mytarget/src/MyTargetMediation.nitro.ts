import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/MyTargetMediation'

/** The MyTarget mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridMyTargetMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridMyTargetMediation' } })
export declare class MyTargetMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
