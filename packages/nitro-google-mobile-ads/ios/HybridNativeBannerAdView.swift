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

  func load(adUnitId: String, width: Double, size: BannerSize, maxHeight: Double) throws -> any Promise<BannerAdSize> {
    let promise = Promise___NitroGoogleMobileAds__BannerAdSize.pending()
    let windowWidth = view.window?.bounds.width ?? UIApplication.shared.topViewController?.view.bounds.width ?? 0
    let adWidth = width > 0 ? width : windowWidth
    switch size {
    case .anchored: view.adSize = currentOrientationAnchoredAdaptiveBanner(width: adWidth)
    case .inline:
      view.adSize = maxHeight >= 32
        ? inlineAdaptiveBanner(width: adWidth, maxHeight: maxHeight)
        : currentOrientationInlineAdaptiveBanner(width: adWidth)
    case .banner: view.adSize = AdSizeBanner
    case .largebanner: view.adSize = AdSizeLargeBanner
    case .mediumrectangle: view.adSize = AdSizeMediumRectangle
    case .fullbanner: view.adSize = AdSizeFullBanner
    case .leaderboard: view.adSize = AdSizeLeaderboard
    }
    view.adUnitID = adUnitId
    view.rootViewController = UIApplication.shared.topViewController
    view.delegate = delegate
    delegate.onResult = { [weak self] error in
      guard let self else { return }
      if let error {
        promise.reject(error: error)
      } else {
        let dimensions = size == .inline ? self.view.intrinsicContentSize : self.view.adSize.size
        promise.resolve(result: BannerAdSize(width: dimensions.width, height: dimensions.height))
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
