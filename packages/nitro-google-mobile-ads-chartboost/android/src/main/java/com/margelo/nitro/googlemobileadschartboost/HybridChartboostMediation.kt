package com.margelo.nitro.googlemobileadschartboost

import com.google.ads.mediation.chartboost.ChartboostMediationAdapter

class HybridChartboostMediation : HybridChartboostMediationSpec() {
  companion object : HybridChartboostMediationSpec.Companion {
    override val adapterVersion: String?
      get() = ChartboostMediationAdapter().getVersionInfo().let { "${it.majorVersion}.${it.minorVersion}.${it.microVersion}" }
  }
}
