internal import GoogleMobileAds
internal import NitroModules
internal import NitroUIRenderer
internal import UIKit

final class HybridNativeAdContentView: HybridNativeAdContentViewSpec {
  typealias AllowedChildrenType = any View

  let view = UIView()
  let layoutNode = LayoutNode()
  var parentReference: (any HybridViewSpec)?
  var gestureRecognizers: [any HybridGestureRecognizerSpec] = []
  private let loader = NativeAdTemplateLoader()

  func load(adUnitId: String, adLabel: String) throws -> any Promise<Void> {
    clear()
    return loader.load(adUnitId: adUnitId) { [weak self] ad in
      guard let self else { return }
      let template = makeNativeAdView(ad: ad, adLabel: adLabel)
      template.frame = view.bounds
      template.autoresizingMask = [.flexibleWidth, .flexibleHeight]
      view.addSubview(template)
    }
  }

  func clear() {
    loader.cancel()
    view.subviews.forEach { $0.removeFromSuperview() }
  }
}

private final class NativeAdTemplateLoader: NSObject, NativeAdLoaderDelegate {
  private var loader: AdLoader?
  private var pending: Promise_void?
  private var onLoad: ((NativeAd) -> Void)?

  func load(adUnitId: String, onLoad: @escaping (NativeAd) -> Void) -> Promise_void {
    let loader = AdLoader(
      adUnitID: adUnitId,
      rootViewController: UIApplication.shared.topViewController,
      adTypes: [.native],
      options: nil
    )
    let promise = Promise_void.pending()
    self.loader = loader
    pending = promise
    self.onLoad = onLoad
    loader.delegate = self
    loader.load(Request())
    return promise
  }

  func cancel() {
    loader?.delegate = nil
    loader = nil
    pending?.reject(error: RuntimeError("The native ad load was cancelled."))
    pending = nil
    onLoad = nil
  }

  func adLoader(_ adLoader: AdLoader, didReceive nativeAd: NativeAd) {
    guard loader === adLoader else { return }
    onLoad?(nativeAd)
    onLoad = nil
    pending?.resolve()
    pending = nil
  }

  func adLoader(_ adLoader: AdLoader, didFailToReceiveAdWithError error: any Error) {
    guard loader === adLoader else { return }
    onLoad = nil
    pending?.reject(error: error)
    pending = nil
  }

  func adLoaderDidFinishLoading(_ adLoader: AdLoader) {
    if loader === adLoader { loader = nil }
  }
}

private func makeNativeAdView(ad: NativeAd, adLabel: String) -> NativeAdView {
  let template = NativeAdView()
  template.backgroundColor = .systemBackground
  let content = UIStackView()
  content.axis = .vertical
  content.spacing = 4
  content.translatesAutoresizingMaskIntoConstraints = false
  template.addSubview(content)
  NSLayoutConstraint.activate([
    content.leadingAnchor.constraint(equalTo: template.leadingAnchor, constant: 12),
    content.trailingAnchor.constraint(equalTo: template.trailingAnchor, constant: -12),
    content.topAnchor.constraint(equalTo: template.topAnchor, constant: 12),
    content.bottomAnchor.constraint(equalTo: template.bottomAnchor, constant: -12),
  ])

  func addText(_ text: String, style: UIFont.TextStyle) -> UILabel {
    let label = UILabel()
    label.text = text
    label.numberOfLines = 2
    label.font = .preferredFont(forTextStyle: style)
    label.textColor = .label
    label.setContentHuggingPriority(.required, for: .vertical)
    content.addArrangedSubview(label)
    return label
  }

  _ = addText(adLabel, style: .caption1)
  if let headline = ad.headline { template.headlineView = addText(headline, style: .headline) }
  if let body = ad.body { template.bodyView = addText(body, style: .subheadline) }
  let media = MediaView()
  media.mediaContent = ad.mediaContent
  content.addArrangedSubview(media)
  media.heightAnchor.constraint(greaterThanOrEqualToConstant: 120).isActive = true
  template.mediaView = media
  if let callToAction = ad.callToAction {
    template.callToActionView = addText(callToAction, style: .headline)
  }
  ad.rootViewController = UIApplication.shared.topViewController
  template.nativeAd = ad
  return template
}
