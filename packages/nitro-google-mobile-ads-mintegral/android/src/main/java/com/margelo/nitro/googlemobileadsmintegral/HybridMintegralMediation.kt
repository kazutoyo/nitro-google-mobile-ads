package com.margelo.nitro.googlemobileadsmintegral

import com.google.ads.mediation.mintegral.MintegralMediationAdapter

class HybridMintegralMediation : HybridMintegralMediationSpec() {
  companion object : HybridMintegralMediationSpec.Companion {
    override val adapterVersion: String?
      get() = MintegralMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
