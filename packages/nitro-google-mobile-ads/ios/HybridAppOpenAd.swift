internal import GoogleMobileAds
internal import NitroModules

final class HybridAppOpenAd: HybridAppOpenAdSpec {
  private let adUnitId: String
  private var ad: AppOpenAd?
  private var loadedAt: ContinuousClock.Instant?
  private let presenter = FullScreenAdPresenter()

  init(adUnitId: String) throws {
    self.adUnitId = adUnitId
    try super.init()
  }

  var isLoaded: Bool {
    guard ad != nil, let loadedAt else { return false }
    return loadedAt.duration(to: ContinuousClock.now) < .seconds(4 * 60 * 60)
  }

  func load() throws -> any Promise<Void> {
    let promise = Promise_void.pending()
    AppOpenAd.load(with: adUnitId, request: Request()) { [weak self] ad, error in
      if let ad {
        self?.ad = ad
        self?.loadedAt = ContinuousClock.now
        promise.resolve()
      } else {
        promise.reject(error: error ?? RuntimeError("The ad failed to load."))
      }
    }
    return promise
  }

  func show() throws -> any Promise<Void> {
    guard isLoaded, let ad else { throw RuntimeError("Load the ad before showing it.") }
    self.ad = nil
    let promise = Promise_void.pending()
    presenter.present(ad, show: { ad.present(from: $0) }) { error in
      if let error { promise.reject(error: error) } else { promise.resolve() }
    }
    return promise
  }
}
