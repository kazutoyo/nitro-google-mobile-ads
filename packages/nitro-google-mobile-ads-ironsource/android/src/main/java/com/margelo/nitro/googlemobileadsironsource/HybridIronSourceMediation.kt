package com.margelo.nitro.googlemobileadsironsource

import com.google.ads.mediation.ironsource.IronSourceAdapter

class HybridIronSourceMediation : HybridIronSourceMediationSpec() {
  companion object : HybridIronSourceMediationSpec.Companion {
    override val adapterVersion: String?
      get() = IronSourceAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
