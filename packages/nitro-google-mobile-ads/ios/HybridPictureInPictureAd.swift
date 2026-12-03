internal import GoogleMobileAds
internal import GoogleMobileAds_Private
internal import NitroModules
internal import UIKit

final class HybridPictureInPictureAd: HybridPictureInPictureAdSpec {
  private let adUnitId: String
  private var ad: PictureInPictureAd?
  private var loading = false
  private let delegate = PictureInPictureAdPresentation()

  init(adUnitId: String) throws {
    self.adUnitId = adUnitId
    try super.init()
  }

  var isLoaded: Bool { ad != nil && !loading }

  func load() throws -> any Promise<Void> {
    guard delegate.pending == nil else { throw RuntimeError("Hide the ad before loading another.") }
    guard !loading else { throw RuntimeError("The ad is already loading.") }
    loading = true
    let promise = Promise_void.pending()
    PictureInPictureAd.load(with: adUnitId, request: Request()) { [weak self] ad, error in
      self?.loading = false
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
    guard isLoaded, delegate.pending == nil, let ad else { throw RuntimeError("Load the ad before showing it.") }
    self.ad = nil
    let promise = Promise_void.pending()
    delegate.pending = promise
    delegate.ad = ad
    ad.delegate = delegate
    let options = PictureInPictureAdOptions()
    options.windowScene = UIApplication.shared.topViewController?.view.window?.windowScene
    ad.show(with: options)
    return promise
  }

  func hide() {
    delegate.ad?.hide()
  }
}

private final class PictureInPictureAdPresentation: NSObject, PictureInPictureAdDelegate {
  var ad: PictureInPictureAd?
  var pending: Promise_void?

  func pictureInPictureAdDidHide(_ ad: PictureInPictureAd) {
    finish()?.resolve()
  }

  func pictureInPictureAdDidFailToShow(_ ad: PictureInPictureAd, error: Error) {
    finish()?.reject(error: error)
  }

  private func finish() -> Promise_void? {
    ad = nil
    let promise = pending
    pending = nil
    return promise
  }
}
