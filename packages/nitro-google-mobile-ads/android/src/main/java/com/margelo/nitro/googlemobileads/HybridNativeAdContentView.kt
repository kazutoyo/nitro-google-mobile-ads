package com.margelo.nitro.googlemobileads

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.widget.LinearLayout
import android.widget.TextView
import com.google.android.libraries.ads.mobile.sdk.common.LoadAdError
import com.google.android.libraries.ads.mobile.sdk.nativead.MediaView
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAd
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdLoader
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdLoaderCallback
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdRequest
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdView
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.resolve
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitro.renderer.NativeView
import com.margelo.nitro.renderer.ViewOperations
import com.margelo.nitro.renderer.ViewState

class HybridNativeAdContentView private constructor(
  private val container: AdContainer,
  override val nativeState: ViewState,
) : HybridNativeAdContentViewSpec(), NativeView, ViewOperations by nativeState {
  private var pending: Promise<Unit>? = null
  private var ad: NativeAd? = null
  private var adView: NativeAdView? = null

  init {
    nativeState.bind(this)
  }

  override fun load(adUnitId: String, adLabel: String): Promise<Unit> {
    clear()
    val promise = Promise<Unit>()
    pending = promise
    val request = NativeAdRequest.Builder(adUnitId, listOf(NativeAd.NativeAdType.NATIVE)).build()
    NativeAdLoader.load(request, object : NativeAdLoaderCallback {
      override fun onNativeAdLoaded(nativeAd: NativeAd) = onMain {
        if (pending !== promise) {
          nativeAd.destroy()
          return@onMain
        }
        pending = null
        ad = nativeAd
        adView = renderNativeAd(container.context, nativeAd, adLabel).also(container::addView)
        promise.resolve()
      }

      override fun onAdFailedToLoad(adError: LoadAdError) = onMain {
        if (pending === promise) {
          pending = null
          promise.reject(Exception(adError.message))
        }
      }
    })
    return promise
  }

  override fun clear() {
    pending?.reject(IllegalStateException("The native ad load was cancelled."))
    pending = null
    adView?.destroy()
    adView = null
    container.removeAllViews()
    ad?.destroy()
    ad = null
  }

  override fun dispose() {
    clear()
    super.dispose()
  }

  companion object : HybridNativeAdContentViewSpec.Companion {
    override fun constructor(): HybridNativeAdContentView {
      val container = AdContainer(AndroidHost.context)
      return HybridNativeAdContentView(container, ViewState(container))
    }
  }
}

private fun renderNativeAd(context: Context, ad: NativeAd, adLabel: String): NativeAdView {
  val density = context.resources.displayMetrics.density
  val padding = (12 * density).toInt()
  val adView = NativeAdView(context)
  val content = LinearLayout(context).apply {
    orientation = LinearLayout.VERTICAL
    setPadding(padding, padding, padding, padding)
    setBackgroundColor(Color.WHITE)
  }
  adView.addView(content, MATCH_PARENT, MATCH_PARENT)

  fun addText(text: String, size: Float, bold: Boolean = false) = TextView(context).apply {
    this.text = text
    textSize = size
    maxLines = 2
    setTextColor(Color.BLACK)
    if (bold) setTypeface(null, Typeface.BOLD)
    content.addView(this, MATCH_PARENT, WRAP_CONTENT)
  }

  addText(adLabel, 12f, true)
  ad.headline?.let { adView.headlineView = addText(it, 17f, true) }
  ad.body?.let { adView.bodyView = addText(it, 14f) }
  val media = MediaView(context)
  content.addView(media, LinearLayout.LayoutParams(MATCH_PARENT, (120 * density).toInt(), 1f))
  ad.callToAction?.let { adView.callToActionView = addText(it, 16f, true) }
  adView.registerNativeAd(ad, media)
  return adView
}
