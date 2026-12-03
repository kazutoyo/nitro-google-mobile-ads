import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/AppLovinMediation'

/** The AppLovin mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridAppLovinMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridAppLovinMediation' } })
export declare class AppLovinMediation extends HybridObject {
  /** The adapter version, such as `13.7.1`, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
