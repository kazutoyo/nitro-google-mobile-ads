internal import Foundation
internal import GoogleMobileAds

final class HybridIronSourceMediation: HybridIronSourceMediationSpec {
  static var adapterVersion: String? {
    // The adapter's headers only forward-declare its class, so look it up the way GMA does.
    guard let adapter = NSClassFromString("GADMediationAdapterIronSource") as? any MediationAdapter.Type else {
      return nil
    }
    let v = adapter.adapterVersion()
    return "\(v.majorVersion).\(v.minorVersion).\(v.patchVersion)"
  }
}
