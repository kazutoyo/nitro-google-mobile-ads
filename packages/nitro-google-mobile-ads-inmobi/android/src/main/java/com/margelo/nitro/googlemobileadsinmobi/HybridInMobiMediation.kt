package com.margelo.nitro.googlemobileadsinmobi

import com.google.ads.mediation.inmobi.InMobiMediationAdapter

class HybridInMobiMediation : HybridInMobiMediationSpec() {
  companion object : HybridInMobiMediationSpec.Companion {
    override val adapterVersion: String?
      get() = InMobiMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
