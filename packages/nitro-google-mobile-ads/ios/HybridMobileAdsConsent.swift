internal import NitroModules
internal import UIKit
internal import UserMessagingPlatform

final class HybridMobileAdsConsent: HybridMobileAdsConsentSpec {
  static func getConsentInfo() throws -> any Promise<ConsentInfo> {
    run { _ in }
  }

  static func requestConsentInfoUpdate(options: ConsentRequestOptions) throws -> any Promise<ConsentInfo> {
    run { info in
      let parameters = RequestParameters()
      parameters.isTaggedForUnderAgeOfConsent = options.tagForUnderAgeOfConsent ?? false
      if let settings = options.debugSettings {
        let debug = DebugSettings()
        debug.testDeviceIdentifiers = settings.testDeviceIds ?? []
        switch settings.geography {
        case .eea: debug.geography = .EEA
        case .regulatedusstate: debug.geography = .regulatedUSState
        case .other: debug.geography = .other
        default: debug.geography = .disabled
        }
        parameters.debugSettings = debug
      }
      try await info.requestConsentInfoUpdate(with: parameters)
    }
  }

  static func showConsentFormIfRequired() throws -> any Promise<ConsentInfo> {
    run { _ in
      try await ConsentForm.loadAndPresentIfRequired(from: UIApplication.shared.topViewController)
    }
  }

  static func showPrivacyOptionsForm() throws -> any Promise<ConsentInfo> {
    run { _ in
      try await ConsentForm.presentPrivacyOptionsForm(from: UIApplication.shared.topViewController)
    }
  }

  static func resetConsent() throws -> any Promise<ConsentInfo> {
    run { info in
      #if DEBUG
      info.reset()
      #endif
    }
  }

  private static func run(
    _ operation: @escaping @MainActor (ConsentInformation) async throws -> Void
  ) -> any Promise<ConsentInfo> {
    let promise = Promise___NitroGoogleMobileAds__ConsentInfo.pending()
    Task { @MainActor in
      let info = ConsentInformation.shared
      do {
        try await operation(info)
        promise.resolve(result: snapshot(info))
      } catch {
        let error = error as NSError
        let code: String
        switch (error.domain, error.code) {
        case (UMPErrorDomain, 1), (UMPErrorDomain, 5): code = "internal"
        case (UMPErrorDomain, 2), (UMPErrorDomain, 4): code = "misconfiguration"
        case (UMPErrorDomain, 3): code = "network"
        case (UMPErrorDomain, 6), (UMPErrorDomain, 9): code = "invalidOperation"
        case (UMPErrorDomain, 7): code = "formUnavailable"
        case (UMPErrorDomain, 8): code = "timeout"
        default: code = "unknown"
        }
        promise.reject(error: NSError(domain: error.domain, code: error.code, userInfo: [
          NSLocalizedDescriptionKey: "[UMP:\(code)] \(error.localizedDescription) (native code: \(error.code))"
        ]))
      }
    }
    return promise
  }

  @MainActor
  private static func snapshot(_ info: ConsentInformation) -> ConsentInfo {
    let status: ConsentStatus
    switch info.consentStatus {
    case .required: status = .required
    case .notRequired: status = .notrequired
    case .obtained: status = .obtained
    default: status = .unknown
    }
    let privacy: PrivacyOptionsRequirement
    switch info.privacyOptionsRequirementStatus {
    case .required: privacy = .required
    case .notRequired: privacy = .notrequired
    default: privacy = .unknown
    }
    return ConsentInfo(
      status: status,
      canRequestAds: info.canRequestAds,
      isConsentFormAvailable: info.formStatus == .available,
      privacyOptionsRequirement: privacy
    )
  }
}
