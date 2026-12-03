import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/InMobiMediation'

/** The InMobi mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridInMobiMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridInMobiMediation' } })
export declare class InMobiMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
