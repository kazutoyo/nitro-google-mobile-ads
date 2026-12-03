import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/UnityMediation'

/** The Unity mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridUnityMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridUnityMediation' } })
export declare class UnityMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
