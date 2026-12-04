internal import GoogleMobileAds
internal import NitroModules

final class HybridRewardedInterstitialAd: HybridRewardedInterstitialAdSpec {
  private let adUnitId: String
  private var ad: RewardedInterstitialAd?
  private let presenter = FullScreenAdPresenter()

  init(adUnitId: String) throws {
    self.adUnitId = adUnitId
    try super.init()
  }

  var isLoaded: Bool { ad != nil }

  func load() throws -> any Promise<Void> {
    let promise = Promise_void.pending()
    RewardedInterstitialAd.load(with: adUnitId, request: Request()) { [weak self] ad, error in
      if let ad {
        self?.ad = ad
        promise.resolve()
      } else {
        promise.reject(error: error ?? RuntimeError("The ad failed to load."))
      }
    }
    return promise
  }

  func show(onReward: any Callback<EarnedReward, Void>) throws -> any Promise<Void> {
    guard let ad else { throw RuntimeError("Load the ad before showing it.") }
    self.ad = nil
    let promise = Promise_void.pending()
    let events = RewardedEvents<EarnedReward>(onReward: { onReward.callAndForget($0) }) { error in
      if let error { promise.reject(error: error) } else { promise.resolve() }
    }
    presenter.present(ad, show: { controller in
      ad.present(from: controller) { [reward = ad.adReward] in
        events.earned(EarnedReward(type: reward.type, amount: reward.amount.doubleValue))
      }
    }, onClose: events.closed)
    return promise
  }
}
