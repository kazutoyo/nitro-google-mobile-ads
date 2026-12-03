import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/MetaMediation'

/** The Meta mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridMetaMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridMetaMediation' } })
export declare class MetaMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
