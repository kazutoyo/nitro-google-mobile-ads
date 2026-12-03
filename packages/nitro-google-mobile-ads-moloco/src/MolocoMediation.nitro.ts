import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/MolocoMediation'

/** The Moloco mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridMolocoMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridMolocoMediation' } })
export declare class MolocoMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
