internal import GoogleMobileAds
internal import NitroModules
internal import UIKit

final class HybridMobileAds: HybridMobileAdsSpec {
  static func initialize() throws -> any Promise<Void> {
    let promise = Promise_void.pending()
    MobileAds.shared.start { _ in promise.resolve() }
    return promise
  }

  static func openAdInspector() throws -> any Promise<Void> {
    let promise = Promise_void.pending()
    MobileAds.shared.presentAdInspector(from: UIApplication.shared.topViewController) { error in
      if let error { promise.reject(error: error) } else { promise.resolve() }
    }
    return promise
  }

  static func setTestDeviceIds(ids: [String]) throws {
    MobileAds.shared.requestConfiguration.testDeviceIdentifiers = ids
  }
}
