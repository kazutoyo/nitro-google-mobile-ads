package com.margelo.nitro.googlemobileads

import android.content.Context
import android.widget.FrameLayout
import com.google.android.libraries.ads.mobile.sdk.banner.AdSize
import com.google.android.libraries.ads.mobile.sdk.banner.AdView
import com.google.android.libraries.ads.mobile.sdk.banner.BannerAd
import com.google.android.libraries.ads.mobile.sdk.banner.BannerAdRequest
import com.google.android.libraries.ads.mobile.sdk.common.AdLoadCallback
import com.google.android.libraries.ads.mobile.sdk.common.LoadAdError
import com.margelo.nitro.core.Promise
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitro.renderer.NativeView
import com.margelo.nitro.renderer.ViewOperations
import com.margelo.nitro.renderer.ViewState

/** Layout sets this container's frame directly, so it stretches the AdView to fill it. */
internal class AdContainer(context: Context) : FrameLayout(context) {
  override fun onLayout(changed: Boolean, left: Int, top: Int, right: Int, bottom: Int) {
    for (i in 0 until childCount) {
      val child = getChildAt(i)
      child.measure(MeasureSpec.makeMeasureSpec(right - left, MeasureSpec.EXACTLY), MeasureSpec.makeMeasureSpec(bottom - top, MeasureSpec.EXACTLY))
      child.layout(0, 0, right - left, bottom - top)
    }
  }
}

class HybridNativeBannerAdView
private constructor(
  private val container: AdContainer,
  override val nativeState: ViewState,
) : HybridNativeBannerAdViewSpec(), NativeView, ViewOperations by nativeState {
  private var adView: AdView? = null

  init {
    nativeState.bind(this)
  }

  override fun load(adUnitId: String, width: Double, size: BannerSize, maxHeight: Double): Promise<BannerAdSize> {
    val promise = Promise<BannerAdSize>()
    val activity = AndroidHost.activity
    val metrics = activity.resources.displayMetrics
    val widthDp = if (width > 0) width.toInt() else (metrics.widthPixels / metrics.density).toInt()
    val adSize = when (size) {
      BannerSize.ANCHORED -> AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(activity, widthDp)
      BannerSize.INLINE -> if (maxHeight >= 32) AdSize.getInlineAdaptiveBannerAdSize(widthDp, maxHeight.toInt())
        else AdSize.getCurrentOrientationInlineAdaptiveBannerAdSize(activity, widthDp)
      BannerSize.BANNER -> AdSize.BANNER
      BannerSize.LARGEBANNER -> AdSize.LARGE_BANNER
      BannerSize.MEDIUMRECTANGLE -> AdSize.MEDIUM_RECTANGLE
      BannerSize.FULLBANNER -> AdSize.FULL_BANNER
      BannerSize.LEADERBOARD -> AdSize.LEADERBOARD
    }
    adView?.destroy()
    container.removeAllViews()
    val view = AdView(activity)
    adView = view
    container.addView(view)
    view.loadAd(BannerAdRequest.Builder(adUnitId, adSize).build(), object : AdLoadCallback<BannerAd> {
      override fun onAdLoaded(ad: BannerAd) = onMain {
        val dimensions = ad.getAdSize()
        promise.resolve(BannerAdSize(dimensions.width.toDouble(), dimensions.height.toDouble()))
      }

      override fun onAdFailedToLoad(adError: LoadAdError) = onMain {
        promise.reject(Exception(adError.message))
      }
    })
    return promise
  }

  override fun dispose() {
    adView?.destroy()
    adView = null
    super.dispose()
  }

  companion object : HybridNativeBannerAdViewSpec.Companion {
    override fun constructor(): HybridNativeBannerAdView {
      val container = AdContainer(AndroidHost.context)
      return HybridNativeBannerAdView(container, ViewState(container))
    }
  }
}
