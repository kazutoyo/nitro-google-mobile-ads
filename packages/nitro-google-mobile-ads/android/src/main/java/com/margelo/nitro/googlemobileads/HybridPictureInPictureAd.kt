package com.margelo.nitro.googlemobileads

import com.google.android.libraries.ads.mobile.sdk.common.AdLoadCallback
import com.google.android.libraries.ads.mobile.sdk.common.FullScreenContentError
import com.google.android.libraries.ads.mobile.sdk.common.LoadAdError
import com.google.android.libraries.ads.mobile.sdk.pip.PictureInPictureAd
import com.google.android.libraries.ads.mobile.sdk.pip.PictureInPictureAdEventCallback
import com.google.android.libraries.ads.mobile.sdk.pip.PictureInPictureAdOptions
import com.google.android.libraries.ads.mobile.sdk.pip.PictureInPictureAdRequest
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.resolve
import com.margelo.nitro.renderer.AndroidHost

class HybridPictureInPictureAd private constructor(private val adUnitId: String) : HybridPictureInPictureAdSpec() {
  private var ad: PictureInPictureAd? = null
  private var loading = false
  private var showing = false
  override val isLoaded: Boolean get() = ad != null && !showing && !loading

  override fun load(): Promise<Unit> {
    check(!showing) { "Hide the ad before loading another." }
    check(!loading) { "The ad is already loading." }
    loading = true
    val promise = Promise<Unit>()
    val request = PictureInPictureAdRequest.Builder(adUnitId).build()
    PictureInPictureAd.load(request, object : AdLoadCallback<PictureInPictureAd> {
      override fun onAdLoaded(ad: PictureInPictureAd) = onMain {
        loading = false
        this@HybridPictureInPictureAd.ad?.destroy()
        this@HybridPictureInPictureAd.ad = ad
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
    current.adEventCallback = object : PictureInPictureAdEventCallback {
      override fun onAdHidden() = onMain {
        if (finish(current)) promise.resolve()
      }

      override fun onAdFailedToShowFullScreenContent(error: FullScreenContentError) = onMain {
        if (finish(current)) promise.reject(showError(error))
      }
    }
    current.show(AndroidHost.activity, PictureInPictureAdOptions.Builder().build())
    return promise
  }

  override fun hide() {
    if (showing) ad?.hide()
  }

  private fun finish(current: PictureInPictureAd): Boolean {
    if (current !== ad) return false
    ad = null
    showing = false
    current.destroy()
    return true
  }

  companion object : HybridPictureInPictureAdSpec.Companion {
    override fun constructor(adUnitId: String) = HybridPictureInPictureAd(adUnitId)
  }
}
