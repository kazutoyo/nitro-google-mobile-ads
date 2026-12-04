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

  static func setRequestConfiguration(configuration: RequestConfiguration) throws {
    let current = MobileAds.shared.requestConfiguration
    if let ids = configuration.testDeviceIds { current.testDeviceIdentifiers = ids }
    if let childDirected = configuration.tagForChildDirectedTreatment {
      current.tagForChildDirectedTreatment = NSNumber(value: childDirected)
    }
    if let underAge = configuration.tagForUnderAgeOfConsent {
      current.tagForUnderAgeOfConsent = NSNumber(value: underAge)
    }
    if let rating = configuration.maxAdContentRating {
      current.maxAdContentRating = GADMaxAdContentRating(rawValue: rating.stringValue)
    }
  }

  static func getAdapterInitializationStatuses() throws -> [AdapterInitializationStatus] {
    MobileAds.shared.initializationStatus.adapterStatusesByClassName.map { name, status in
      AdapterInitializationStatus(
        adapterClassName: name,
        isReady: status.state == .ready,
        description: status.description,
        latency: status.latency * 1000
      )
    }
  }
}
