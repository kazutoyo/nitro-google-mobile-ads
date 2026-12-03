// swift-tools-version: 6.4

import Foundation
import PackageDescription

let name = "NitroGoogleMobileAdsLiftoffMonetize"
let generated = "nitrogen/generated"
let nitroDependencies: [Target.Dependency] = [
  .product(name: "NitroModules", package: "nitro-core")
]
let cxxSettings: [CXXSetting] = [
  .define("DEBUG", .when(configuration: .debug)),
  .define("NDEBUG", .when(configuration: .release)),
  .disableWarning("nullability-extension"),
]
let swiftSources = ["ios", "\(generated)/apple/swift"]
let bridgeSources = ["c++", "NitroGoogleMobileAdsLiftoffMonetize-Swift-Cxx-Bridge.cpp", "NitroGoogleMobileAdsLiftoffMonetizeAutolinking.cpp"]
// Bare-host integration. Nitrogen generates the bindings; this manifest owns the targets.
let package = Package(
  name: name,
  platforms: [.iOS(.v16), .macOS(.v13)],
  products: [
    .library(name: name, targets: ["\(name)Cxx", name, "\(name)SwiftBridge"])
  ],
  dependencies: [
    .package(path: "../nitro-core"),
    .package(url: "https://github.com/googleads/googleads-mobile-ios-mediation-liftoffmonetize.git", exact: "7.8.000"),
    .package(url: "https://github.com/googleads/swift-package-manager-google-mobile-ads.git", "13.0.0"..<"14.0.0"),
  ],
  targets: [
    .target(
      name: "\(name)Cxx",
      dependencies: nitroDependencies,
      path: "\(generated)/shared/c++",
      exclude: ["include"],
      publicHeadersPath: "include",
      cxxSettings: cxxSettings
    ),
    .target(
      name: "\(name)AppleCxx",
      dependencies: [.target(name: "\(name)Cxx")] + nitroDependencies,
      path: "\(generated)/apple/\(name)AppleCxx",
      cxxSettings: cxxSettings
    ),
    .target(
      name: name,
      dependencies: [
        .target(name: "\(name)AppleCxx"),
        .product(name: "LiftoffMonetizeAdapterTarget", package: "googleads-mobile-ios-mediation-liftoffmonetize"),
        .product(name: "GoogleMobileAds", package: "swift-package-manager-google-mobile-ads"),
      ] + nitroDependencies,
      path: ".",
      exclude: excludes(in: ".", keeping: swiftSources),
      sources: swiftSources,
      cxxSettings: cxxSettings,
      swiftSettings: [
        // UIKit implementations run synchronously on the host's main thread.
        .swiftLanguageMode(.v5),
        .unsafeFlags(["-strict-concurrency=minimal"]),
        .enableUpcomingFeature("InternalImportsByDefault"),
        // TODO: Nitrogen's Swift for a spec with only static members uses `margelo.nitro`
        // without importing NitroModulesAppleCxx, which this feature rejects. Re-enable once fixed.
        .interoperabilityMode(.Cxx),
        .unsafeFlags(["-Xfrontend", "-clang-header-expose-decls=has-expose-attr-or-stdlib"]),
        .unsafeFlags([
          "-Xfrontend", "-clang-header-expose-module",
          "-Xfrontend", "NitroModules=NitroModules-Swift.h",
        ]),
      ],
      // The adapter is a static archive, and GMA finds its class by name at runtime. Nothing
      // references the class, so -ObjC keeps the linker from stripping it.
      linkerSettings: [.unsafeFlags(["-ObjC"])]
    ),
    .target(
      name: "\(name)SwiftBridge",
      dependencies: [.target(name: name), .target(name: "\(name)AppleCxx")] + nitroDependencies,
      path: "\(generated)/apple",
      exclude: excludes(in: "\(generated)/apple", keeping: bridgeSources) + ["c++/include"],
      sources: bridgeSources,
      publicHeadersPath: "c++/include",
      cxxSettings: cxxSettings + [
        .unsafeFlags(["-I${GENERATED_MODULEMAP_DIR}", "-fno-modules"])
      ]
    ),
  ],
  cxxLanguageStandard: .cxx20
)

func excludes(in path: String, keeping sources: [String]) -> [String] {
  var parents: Set<String> = [""]
  for source in sources {
    var components = source.split(separator: "/").dropLast()
    while !components.isEmpty {
      parents.insert(components.joined(separator: "/"))
      components = components.dropLast()
    }
  }
  let root = URL(fileURLWithPath: Context.packageDirectory).appendingPathComponent(path)
  return parents.sorted().flatMap { parent in
    let entries =
      (try? FileManager.default.contentsOfDirectory(
        atPath: root.appendingPathComponent(parent).path)) ?? []
    return entries.sorted().compactMap { entry in
      let entryPath = parent.isEmpty ? entry : "\(parent)/\(entry)"
      return entry.hasPrefix(".") || sources.contains(entryPath) || parents.contains(entryPath)
        ? nil : entryPath
    }
  }
}
