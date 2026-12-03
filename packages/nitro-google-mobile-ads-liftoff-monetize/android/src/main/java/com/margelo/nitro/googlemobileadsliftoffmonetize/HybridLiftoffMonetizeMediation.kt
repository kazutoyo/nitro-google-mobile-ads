package com.margelo.nitro.googlemobileadsliftoffmonetize

import com.google.ads.mediation.vungle.VungleMediationAdapter

class HybridLiftoffMonetizeMediation : HybridLiftoffMonetizeMediationSpec() {
  companion object : HybridLiftoffMonetizeMediationSpec.Companion {
    override val adapterVersion: String?
      get() = VungleMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
