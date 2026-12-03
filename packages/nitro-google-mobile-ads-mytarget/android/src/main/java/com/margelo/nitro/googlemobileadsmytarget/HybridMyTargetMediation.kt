package com.margelo.nitro.googlemobileadsmytarget

import com.google.ads.mediation.mytarget.MyTargetMediationAdapter

class HybridMyTargetMediation : HybridMyTargetMediationSpec() {
  companion object : HybridMyTargetMediationSpec.Companion {
    override val adapterVersion: String?
      get() = MyTargetMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
