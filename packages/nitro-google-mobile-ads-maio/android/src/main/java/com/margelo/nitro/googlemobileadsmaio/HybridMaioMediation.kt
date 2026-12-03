package com.margelo.nitro.googlemobileadsmaio

import com.google.ads.mediation.maio.MaioMediationAdapter

class HybridMaioMediation : HybridMaioMediationSpec() {
  companion object : HybridMaioMediationSpec.Companion {
    override val adapterVersion: String?
      get() = MaioMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
