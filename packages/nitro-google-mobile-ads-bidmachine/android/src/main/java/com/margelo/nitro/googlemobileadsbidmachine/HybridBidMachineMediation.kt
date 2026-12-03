package com.margelo.nitro.googlemobileadsbidmachine

import com.google.ads.mediation.bidmachine.BidMachineMediationAdapter

class HybridBidMachineMediation : HybridBidMachineMediationSpec() {
  companion object : HybridBidMachineMediationSpec.Companion {
    override val adapterVersion: String?
      get() = BidMachineMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
