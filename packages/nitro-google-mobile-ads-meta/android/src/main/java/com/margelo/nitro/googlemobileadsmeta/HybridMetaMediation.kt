package com.margelo.nitro.googlemobileadsmeta

import com.google.ads.mediation.facebook.FacebookMediationAdapter

class HybridMetaMediation : HybridMetaMediationSpec() {
  companion object : HybridMetaMediationSpec.Companion {
    override val adapterVersion: String?
      get() = FacebookMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
