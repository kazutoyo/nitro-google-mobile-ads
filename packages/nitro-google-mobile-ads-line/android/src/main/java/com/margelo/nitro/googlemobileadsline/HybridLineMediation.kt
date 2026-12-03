package com.margelo.nitro.googlemobileadsline

import com.google.ads.mediation.line.LineMediationAdapter

class HybridLineMediation : HybridLineMediationSpec() {
  companion object : HybridLineMediationSpec.Companion {
    override val adapterVersion: String?
      get() = LineMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
