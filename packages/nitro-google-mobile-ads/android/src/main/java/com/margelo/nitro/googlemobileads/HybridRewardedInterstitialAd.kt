package com.margelo.nitro.googlemobileads

import com.google.android.libraries.ads.mobile.sdk.common.AdRequest
import com.google.android.libraries.ads.mobile.sdk.common.FullScreenContentError
import com.google.android.libraries.ads.mobile.sdk.rewarded.OnUserEarnedRewardListener
import com.google.android.libraries.ads.mobile.sdk.rewarded.RewardItem
import com.google.android.libraries.ads.mobile.sdk.rewardedinterstitial.RewardedInterstitialAd
import com.google.android.libraries.ads.mobile.sdk.rewardedinterstitial.RewardedInterstitialAdEventCallback
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.core.resolve
import com.margelo.nitro.renderer.AndroidHost

class HybridRewardedInterstitialAd private constructor(private val adUnitId: String) : HybridRewardedInterstitialAdSpec() {
  private var ad: RewardedInterstitialAd? = null

  override val isLoaded: Boolean get() = ad != null

  override fun load(): Promise<Unit> {
    val promise = Promise<Unit>()
    RewardedInterstitialAd.load(AdRequest.Builder(adUnitId).build(), loadCallback<RewardedInterstitialAd>(promise) {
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
    current.adEventCallback = object : RewardedInterstitialAdEventCallback {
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

  companion object : HybridRewardedInterstitialAdSpec.Companion {
    override fun constructor(adUnitId: String) = HybridRewardedInterstitialAd(adUnitId)
  }
}
