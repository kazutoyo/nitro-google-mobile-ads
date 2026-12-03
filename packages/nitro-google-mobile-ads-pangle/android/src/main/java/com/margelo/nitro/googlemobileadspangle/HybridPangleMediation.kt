package com.margelo.nitro.googlemobileadspangle

import com.google.ads.mediation.pangle.PangleMediationAdapter

class HybridPangleMediation : HybridPangleMediationSpec() {
  companion object : HybridPangleMediationSpec.Companion {
    override val adapterVersion: String?
      get() = PangleMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
