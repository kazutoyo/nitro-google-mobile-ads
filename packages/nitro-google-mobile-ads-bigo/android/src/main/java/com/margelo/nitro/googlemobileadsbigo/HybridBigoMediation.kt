package com.margelo.nitro.googlemobileadsbigo

import com.google.ads.mediation.bigo.BigoMediationAdapter

class HybridBigoMediation : HybridBigoMediationSpec() {
  companion object : HybridBigoMediationSpec.Companion {
    override val adapterVersion: String?
      get() = BigoMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
