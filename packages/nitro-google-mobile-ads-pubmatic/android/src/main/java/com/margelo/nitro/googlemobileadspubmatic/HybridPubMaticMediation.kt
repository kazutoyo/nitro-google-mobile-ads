package com.margelo.nitro.googlemobileadspubmatic

import com.google.ads.mediation.pubmatic.PubMaticMediationAdapter

class HybridPubMaticMediation : HybridPubMaticMediationSpec() {
  companion object : HybridPubMaticMediationSpec.Companion {
    override val adapterVersion: String?
      get() = PubMaticMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
