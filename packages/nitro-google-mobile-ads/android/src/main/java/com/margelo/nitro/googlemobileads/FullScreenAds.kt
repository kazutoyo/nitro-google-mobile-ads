package com.margelo.nitro.googlemobileads

import android.os.Handler
import android.os.Looper
import com.google.android.libraries.ads.mobile.sdk.common.AdLoadCallback
import com.google.android.libraries.ads.mobile.sdk.common.AdRequest
import com.google.android.libraries.ads.mobile.sdk.common.FullScreenContentError
import com.google.android.libraries.ads.mobile.sdk.common.LoadAdError
import com.google.android.libraries.ads.mobile.sdk.interstitial.InterstitialAd
import com.google.android.libraries.ads.mobile.sdk.interstitial.InterstitialAdEventCallback
import com.google.android.libraries.ads.mobile.sdk.rewarded.OnUserEarnedRewardListener
import com.google.android.libraries.ads.mobile.sdk.rewarded.RewardItem
import com.google.android.libraries.ads.mobile.sdk.rewarded.RewardedAd
import com.google.android.libraries.ads.mobile.sdk.rewarded.RewardedAdEventCallback
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.core.resolve
import com.margelo.nitro.renderer.AndroidHost

private val mainHandler = Handler(Looper.getMainLooper())

/** SDK callbacks arrive on background threads; ad state lives on the main thread with JS. */
internal fun onMain(block: () -> Unit) {
  mainHandler.post(block)
}

internal fun <T : Any> loadCallback(promise: Promise<Unit>, onLoaded: (T) -> Unit) = object : AdLoadCallback<T> {
  override fun onAdLoaded(ad: T) = onMain {
    onLoaded(ad)
    promise.resolve()
  }

  override fun onAdFailedToLoad(adError: LoadAdError) = onMain {
    promise.reject(Exception(adError.message))
  }
}

internal fun showError(error: FullScreenContentError) = Exception(error.message)

class HybridInterstitialAd private constructor(private val adUnitId: String) : HybridInterstitialAdSpec() {
  private var ad: InterstitialAd? = null

  override val isLoaded: Boolean get() = ad != null

  override fun load(): Promise<Unit> {
    val promise = Promise<Unit>()
    InterstitialAd.load(AdRequest.Builder(adUnitId).build(), loadCallback<InterstitialAd>(promise) {
      ad?.destroy()
      ad = it
    })
    return promise
  }

  override fun show(): Promise<Unit> {
    val current = ad ?: throw IllegalStateException("Load the ad before showing it.")
    ad = null
    val promise = Promise<Unit>()
    current.adEventCallback = object : InterstitialAdEventCallback {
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

  companion object : HybridInterstitialAdSpec.Companion {
    override fun constructor(adUnitId: String) = HybridInterstitialAd(adUnitId)
  }
}

class HybridRewardedAd private constructor(private val adUnitId: String) : HybridRewardedAdSpec() {
  private var ad: RewardedAd? = null

  override val isLoaded: Boolean get() = ad != null

  override fun load(): Promise<Unit> {
    val promise = Promise<Unit>()
    RewardedAd.load(AdRequest.Builder(adUnitId).build(), loadCallback<RewardedAd>(promise) {
      ad?.destroy()
      ad = it
    })
    return promise
  }

  override fun show(onReward: Callback<(EarnedReward) -> Unit>): Promise<Unit> {
    val current = ad ?: throw IllegalStateException("Load the ad before showing it.")
    ad = null
    val promise = Promise<Unit>()
    var notifyReward = true
    current.adEventCallback = object : RewardedAdEventCallback {
      override fun onAdDismissedFullScreenContent() = onMain {
        // The SDK can still deliver an earned reward after dismissal.
        promise.resolve()
      }

      override fun onAdFailedToShowFullScreenContent(fullScreenContentError: FullScreenContentError) = onMain {
        notifyReward = false
        current.destroy()
        promise.reject(showError(fullScreenContentError))
      }
    }
    current.show(AndroidHost.activity, object : OnUserEarnedRewardListener {
      override fun onUserEarnedReward(rewardItem: RewardItem) = onMain {
        if (notifyReward) {
          notifyReward = false
          onReward.callAndForget(EarnedReward(rewardItem.type, rewardItem.amount.toDouble()))
        }
      }
    })
    return promise
  }

  companion object : HybridRewardedAdSpec.Companion {
    override fun constructor(adUnitId: String) = HybridRewardedAd(adUnitId)
  }
}
