import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/PangleMediation'

/** The Pangle mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridPangleMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridPangleMediation' } })
export declare class PangleMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
