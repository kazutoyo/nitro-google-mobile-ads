package com.margelo.nitro.googlemobileadsimobile

import com.google.ads.mediation.imobile.IMobileAdapter

class HybridIMobileMediation : HybridIMobileMediationSpec() {
  companion object : HybridIMobileMediationSpec.Companion {
    override val adapterVersion: String?
      get() = IMobileAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
