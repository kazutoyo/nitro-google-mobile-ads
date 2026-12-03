package com.margelo.nitro.googlemobileadsdtexchange

import com.google.ads.mediation.fyber.FyberMediationAdapter

class HybridDTExchangeMediation : HybridDTExchangeMediationSpec() {
  companion object : HybridDTExchangeMediationSpec.Companion {
    override val adapterVersion: String?
      get() = FyberMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
