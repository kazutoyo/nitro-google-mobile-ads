internal import GoogleMobileAds
internal import NitroModules

final class HybridInterstitialAd: HybridInterstitialAdSpec {
  private let adUnitId: String
  private var ad: InterstitialAd?
  private let presenter = FullScreenAdPresenter()

  init(adUnitId: String) throws {
    self.adUnitId = adUnitId
    try super.init()
  }

  var isLoaded: Bool { ad != nil }

  func load() throws -> any Promise<Void> {
    let promise = Promise_void.pending()
    InterstitialAd.load(with: adUnitId, request: Request()) { [weak self] ad, error in
      if let ad {
        self?.ad = ad
        promise.resolve()
      } else {
        promise.reject(error: error ?? RuntimeError("The ad failed to load."))
      }
    }
    return promise
  }

  func show() throws -> any Promise<Void> {
    guard let ad else { throw RuntimeError("Load the ad before showing it.") }
    self.ad = nil
    let promise = Promise_void.pending()
    presenter.present(ad, show: { ad.present(from: $0) }) { error in
      if let error { promise.reject(error: error) } else { promise.resolve() }
    }
    return promise
  }
}
