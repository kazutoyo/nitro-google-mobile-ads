internal import GoogleMobileAds
internal import NitroModules

typealias RewardPromise = Promise___NitroGoogleMobileAds__SwiftContainer_swift__Optional___NitroGoogleMobileAds__EarnedReward_

final class HybridRewardedAd: HybridRewardedAdSpec {
  private let adUnitId: String
  private var ad: RewardedAd?
  private let presenter = FullScreenAdPresenter()

  init(adUnitId: String) throws {
    self.adUnitId = adUnitId
    try super.init()
  }

  var isLoaded: Bool { ad != nil }

  func load() throws -> any Promise<Void> {
    let promise = Promise_void.pending()
    RewardedAd.load(with: adUnitId, request: Request()) { [weak self] ad, error in
      if let ad {
        self?.ad = ad
        promise.resolve()
      } else {
        promise.reject(error: error ?? RuntimeError("The ad failed to load."))
      }
    }
    return promise
  }

  func show() throws -> any Promise<EarnedReward?> {
    guard let ad else { throw RuntimeError("Load the ad before showing it.") }
    self.ad = nil
    let promise = RewardPromise.pending()
    var earned: EarnedReward?
    presenter.present(ad, show: { controller in
      ad.present(from: controller) {
        earned = EarnedReward(type: ad.adReward.type, amount: ad.adReward.amount.doubleValue)
      }
    }) { error in
      if let error { promise.reject(error: error) } else { promise.resolve(result: earned) }
    }
    return promise
  }
}
