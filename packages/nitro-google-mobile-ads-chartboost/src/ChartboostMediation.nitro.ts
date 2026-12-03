import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/ChartboostMediation'

/** The Chartboost mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridChartboostMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridChartboostMediation' } })
export declare class ChartboostMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
