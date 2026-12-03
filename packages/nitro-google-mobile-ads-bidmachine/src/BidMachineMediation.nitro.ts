import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/BidMachineMediation'

/** The BidMachine mediation adapter linked into the app. */
@iOS({ language: 'swift', implementation: { className: 'HybridBidMachineMediation' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridBidMachineMediation' } })
export declare class BidMachineMediation extends HybridObject {
  /** The adapter version, as reported by the native SDK, or `undefined` if the adapter is not linked. */
  static readonly adapterVersion: string | undefined
}
