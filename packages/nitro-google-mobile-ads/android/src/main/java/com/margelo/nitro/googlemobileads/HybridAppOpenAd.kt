package com.margelo.nitro.googlemobileads

import android.os.SystemClock
import com.google.android.libraries.ads.mobile.sdk.common.AdRequest
import com.google.android.libraries.ads.mobile.sdk.common.FullScreenContentError
import com.google.android.libraries.ads.mobile.sdk.appopen.AppOpenAd
import com.google.android.libraries.ads.mobile.sdk.appopen.AppOpenAdEventCallback
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.resolve
import com.margelo.nitro.renderer.AndroidHost

class HybridAppOpenAd private constructor(private val adUnitId: String) : HybridAppOpenAdSpec() {
  private var ad: AppOpenAd? = null

  private var loadedAt = 0L

  override val isLoaded: Boolean
    get() = ad != null && SystemClock.elapsedRealtime() - loadedAt < 4 * 60 * 60 * 1000L

  override fun load(): Promise<Unit> {
    val promise = Promise<Unit>()
    AppOpenAd.load(AdRequest.Builder(adUnitId).build(), loadCallback<AppOpenAd>(promise) {
      ad?.destroy()
      ad = it
      loadedAt = SystemClock.elapsedRealtime()
    })
    return promise
  }

  override fun show(): Promise<Unit> {
    if (!isLoaded) {
      ad?.destroy()
      ad = null
    }
    val current = ad ?: throw IllegalStateException("Load the ad before showing it.")
    ad = null
    val promise = Promise<Unit>()
    current.adEventCallback = object : AppOpenAdEventCallback {
      override fun onAdDismissedFullScreenContent() = onMain {
        current.destroy()
        promise.resolve()
      }

      override fun onAdFailedToShowFullScreenContent(fullScreenContentError: FullScreenContentError) = onMain {
        current.destroy()
        promise.reject(showError(fullScreenContentError))
      }
    }
    current.show(AndroidHost.activity)
    return promise
  }

  companion object : HybridAppOpenAdSpec.Companion {
    override fun constructor(adUnitId: String) = HybridAppOpenAd(adUnitId)
  }
}
