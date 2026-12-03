package com.margelo.nitro.googlemobileadsunity

import com.google.ads.mediation.unity.UnityMediationAdapter

class HybridUnityMediation : HybridUnityMediationSpec() {
  companion object : HybridUnityMediationSpec.Companion {
    override val adapterVersion: String?
      get() = UnityMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
