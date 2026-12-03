import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/LineMediation'

/** The Line mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridLineMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridLineMediation' } })
export declare class LineMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
