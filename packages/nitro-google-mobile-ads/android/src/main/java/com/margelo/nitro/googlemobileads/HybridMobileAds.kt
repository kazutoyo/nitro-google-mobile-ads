package com.margelo.nitro.googlemobileads

import android.content.pm.PackageManager
import com.google.android.libraries.ads.mobile.sdk.MobileAds
import com.google.android.libraries.ads.mobile.sdk.common.RequestConfiguration
import com.google.android.libraries.ads.mobile.sdk.initialization.InitializationConfig
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.resolve
import com.margelo.nitro.renderer.AndroidHost

class HybridMobileAds : HybridMobileAdsSpec() {
  companion object : HybridMobileAdsSpec.Companion {
    override fun initialize(): Promise<Unit> {
      val promise = Promise<Unit>()
      val context = AndroidHost.activity.applicationContext
      // The Next-Gen SDK takes the App ID explicitly; read it from the standard manifest entry.
      @Suppress("DEPRECATION")
      val appId = context.packageManager
        .getApplicationInfo(context.packageName, PackageManager.GET_META_DATA)
        .metaData?.getString("com.google.android.gms.ads.APPLICATION_ID")
      if (appId == null) {
        promise.reject(IllegalStateException("Add com.google.android.gms.ads.APPLICATION_ID meta-data to AndroidManifest.xml."))
        return promise
      }
      // initialize() does disk work, so it runs off the main thread.
      Thread {
        MobileAds.initialize(context, InitializationConfig.Builder(appId).build()) { promise.resolve() }
      }.start()
      return promise
    }

    override fun openAdInspector(): Promise<Unit> {
      val promise = Promise<Unit>()
      MobileAds.openAdInspector { error ->
        onMain {
          if (error == null) promise.resolve() else promise.reject(Exception(error.message))
        }
      }
      return promise
    }

    override fun setTestDeviceIds(ids: Array<String>) {
      MobileAds.setRequestConfiguration(RequestConfiguration.Builder().setTestDeviceIds(ids.toList()).build())
    }
  }
}
