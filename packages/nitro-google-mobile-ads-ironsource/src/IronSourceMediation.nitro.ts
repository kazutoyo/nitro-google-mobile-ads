import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/IronSourceMediation'

/** The IronSource mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridIronSourceMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridIronSourceMediation' } })
export declare class IronSourceMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
