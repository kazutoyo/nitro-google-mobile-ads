internal import GoogleMobileAds
internal import NitroModules
internal import UIKit

/// Presents a full-screen ad and reports when it closes. JS calls arrive on the main thread.
final class FullScreenAdPresenter: NSObject, FullScreenContentDelegate {
  private static var active: FullScreenAdPresenter?
  private var currentAd: (any FullScreenPresentingAd)?
  private var onClose: ((Error?) -> Void)?

  func present(_ ad: FullScreenPresentingAd, show: (UIViewController) -> Void, onClose: @escaping (Error?) -> Void) {
    guard Self.active == nil else {
      onClose(RuntimeError("Another full-screen ad is already presenting."))
      return
    }
    guard let controller = UIApplication.shared.topViewController else {
      onClose(RuntimeError("No view controller is available to present the ad."))
      return
    }
    Self.active = self
    currentAd = ad
    self.onClose = onClose
    ad.fullScreenContentDelegate = self
    show(controller)
  }

  func adDidDismissFullScreenContent(_ ad: any FullScreenPresentingAd) {
    finish(nil)
  }

  func ad(_ ad: any FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: any Error) {
    finish(error)
  }

  private func finish(_ error: Error?) {
    let onClose = self.onClose
    self.onClose = nil
    currentAd = nil
    Self.active = nil
    onClose?(error)
  }
}

extension UIApplication {
  var topViewController: UIViewController? {
    let windows = connectedScenes.compactMap { ($0 as? UIWindowScene)?.keyWindow }
    var controller = windows.first?.rootViewController
    while let presented = controller?.presentedViewController {
      controller = presented
    }
    return controller
  }
}
