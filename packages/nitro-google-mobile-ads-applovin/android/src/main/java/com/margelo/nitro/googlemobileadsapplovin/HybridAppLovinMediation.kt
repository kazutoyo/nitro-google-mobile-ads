package com.margelo.nitro.googlemobileadsapplovin

import com.google.ads.mediation.applovin.AppLovinMediationAdapter

class HybridAppLovinMediation : HybridAppLovinMediationSpec() {
  companion object : HybridAppLovinMediationSpec.Companion {
    override val adapterVersion: String?
      get() = AppLovinMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
