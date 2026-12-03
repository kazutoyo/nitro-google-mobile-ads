package com.margelo.nitro.googlemobileadsmoloco

import com.google.ads.mediation.moloco.MolocoMediationAdapter

class HybridMolocoMediation : HybridMolocoMediationSpec() {
  companion object : HybridMolocoMediationSpec.Companion {
    override val adapterVersion: String?
      get() = MolocoMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
