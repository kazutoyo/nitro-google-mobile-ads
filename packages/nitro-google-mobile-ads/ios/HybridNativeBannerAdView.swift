internal import GoogleMobileAds
internal import NitroModules
internal import NitroUIRenderer
internal import UIKit

final class HybridNativeBannerAdView: HybridNativeBannerAdViewSpec {
  typealias AllowedChildrenType = any View

  let view = BannerView()
  let layoutNode = LayoutNode()
  var parentReference: (any HybridViewSpec)?
  var gestureRecognizers: [any HybridGestureRecognizerSpec] = []
  private let delegate = BannerDelegate()

  func load(adUnitId: String, width: Double) throws -> any Promise<BannerAdSize> {
    let promise = Promise___NitroGoogleMobileAds__BannerAdSize.pending()
    let windowWidth = view.window?.bounds.width ?? UIApplication.shared.topViewController?.view.bounds.width ?? 0
    view.adSize = currentOrientationAnchoredAdaptiveBanner(width: width > 0 ? width : windowWidth)
    view.adUnitID = adUnitId
    view.rootViewController = UIApplication.shared.topViewController
    view.delegate = delegate
    delegate.onResult = { [weak self] error in
      guard let self else { return }
      if let error {
        promise.reject(error: error)
      } else {
        let size = self.view.adSize.size
        promise.resolve(result: BannerAdSize(width: size.width, height: size.height))
      }
    }
    view.load(Request())
    return promise
  }
}

/// Settles the pending load once. Auto-refreshes after the first load are ignored.
private final class BannerDelegate: NSObject, BannerViewDelegate {
  var onResult: ((Error?) -> Void)?

  func bannerViewDidReceiveAd(_ bannerView: BannerView) {
    finish(nil)
  }

  func bannerView(_ bannerView: BannerView, didFailToReceiveAdWithError error: any Error) {
    finish(error)
  }

  private func finish(_ error: Error?) {
    let onResult = self.onResult
    self.onResult = nil
    onResult?(error)
  }
}
