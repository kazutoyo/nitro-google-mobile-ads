package com.margelo.nitro.googlemobileads

import com.google.android.libraries.ads.mobile.sdk.common.AdLoadCallback
import com.google.android.libraries.ads.mobile.sdk.common.FullScreenContentError
import com.google.android.libraries.ads.mobile.sdk.common.LoadAdError
import com.google.android.libraries.ads.mobile.sdk.squeezeback.SqueezebackAd
import com.google.android.libraries.ads.mobile.sdk.squeezeback.SqueezebackAdEventCallback
import com.google.android.libraries.ads.mobile.sdk.squeezeback.SqueezebackAdRequest
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.resolve
import com.margelo.nitro.renderer.AndroidHost

class HybridSqueezebackAd private constructor(private val adUnitId: String) : HybridSqueezebackAdSpec() {
  private var ad: SqueezebackAd? = null
  private var loading = false
  private var showing = false
  override val isLoaded: Boolean get() = ad != null && !showing && !loading

  override fun load(): Promise<Unit> {
    check(!showing) { "Hide the ad before loading another." }
    check(!loading) { "The ad is already loading." }
    loading = true
    val promise = Promise<Unit>()
    val request = SqueezebackAdRequest.Builder(adUnitId).build()
    SqueezebackAd.load(request, object : AdLoadCallback<SqueezebackAd> {
      override fun onAdLoaded(ad: SqueezebackAd) = onMain {
        loading = false
        this@HybridSqueezebackAd.ad?.destroy()
        this@HybridSqueezebackAd.ad = ad
        promise.resolve()
      }

      override fun onAdFailedToLoad(adError: LoadAdError) = onMain {
        loading = false
        promise.reject(Exception(adError.message))
      }
    })
    return promise
  }

  override fun show(): Promise<Unit> {
    check(isLoaded) { "Load the ad before showing it." }
    val current = checkNotNull(ad)
    val promise = Promise<Unit>()
    showing = true
    current.adEventCallback = object : SqueezebackAdEventCallback {
      override fun onAdHidden() = onMain {
        if (finish(current)) promise.resolve()
      }

      override fun onAdFailedToShowFullScreenContent(fullScreenContentError: FullScreenContentError) {
        onAdFailedToShow(fullScreenContentError)
      }

      override fun onAdFailedToShow(error: FullScreenContentError) = onMain {
        if (finish(current)) promise.reject(showError(error))
      }
    }
    current.show(AndroidHost.activity)
    return promise
  }

  override fun hide() {
    if (showing) ad?.hide()
  }

  private fun finish(current: SqueezebackAd): Boolean {
    if (current !== ad) return false
    ad = null
    showing = false
    current.destroy()
    return true
  }

  companion object : HybridSqueezebackAdSpec.Companion {
    override fun constructor(adUnitId: String) = HybridSqueezebackAd(adUnitId)
  }
}
