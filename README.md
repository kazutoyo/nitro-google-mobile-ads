# nitro-google-mobile-ads

Google Mobile Ads (AdMob) for [NitroUI](https://nitro-ui.com).

> [!NOTE]
> This is a community project. It is not affiliated with, endorsed by, or sponsored by Google. Google Mobile Ads and AdMob are trademarks of Google LLC.

[Documentation](https://kazutoyo.github.io/nitro-google-mobile-ads/)

| Package | Contents |
|---|---|
| [`nitro-google-mobile-ads`](packages/nitro-google-mobile-ads) | Banner, interstitial, rewarded, rewarded interstitial, app open, native, picture-in-picture and squeezeback ads |
| [18 optional mediation packages](packages/nitro-google-mobile-ads/MEDIATION.md) | One independently versioned package per ad network |

## Requirements

- NitroUI 0.3.0 or later (`nitro-ui-renderer`)
- `nitro-core` 1.0.0-alpha.nightly.137 or later

NitroUI and `nitro-core` are pre-release, so this package is too. Expect breaking changes in minor versions until 1.0.

[`example/`](example) is a NitroUI app that uses every package. CI builds a fresh copy from npm tarballs for iOS and Android.

## Develop

```sh
bun install          # also prepares example/ and generates the Nitro bindings
bun run typecheck
cd example && bun run start
```

Edit specs in `packages/*/src/**/*.nitro.ts`. `nitro-ui prepare` regenerates the bindings, and `prepack` generates them for publishing, so `nitrogen/generated` is not committed.

## Documentation

Install the docs dependencies with `(cd website && bun install)`. Run `bun run docs:dev` to edit the site locally. Use `bun run docs:check` to check links and `bun run docs:build` to create the static site. The Pages workflow publishes documentation changes from `main`.

## Mobile E2E

Install dependencies with `bun install`, then build the example for the target
device. Use a Debug build so it can load the bundle from the NitroUI dev server.

```sh
# iOS
(cd example && bun run ios --build-only)
# Android (use the ABI of your leased emulator)
(cd example && bun run android --build-only --abi arm64-v8a)
```

From the repository root, lease a device with simlock. Keep the lease running
and use the returned `device.address` as `E2E_DEVICE`. For Android, also export
the lease's environment and set `E2E_PLATFORM=android`.

```sh
E2E_DEVICE=<device-address> bun run test:e2e tests/example.e2e.ts
```

The runner installs the build and starts the NitroUI dev server on port 8090.
Set `E2E_APP_PATH` for a build in a different location or `E2E_PORT` if that port
is in use.

The startup test checks SDK initialization and all 18 linked adapter versions.
The iOS interstitial test uses Google's demo ad unit and a ChatGPT agent step.
Sign in once, then run the whole suite. Set `E2E_MODEL` to use another model
available on your ChatGPT plan.

```sh
bunx e2e login openai
E2E_DEVICE=<device-address> bun run test:e2e
```

## Versions

Each package follows its own semver, recorded with [changesets](https://github.com/changesets/changesets). Run `bun run changeset` in a PR that changes a package.

- **Major**: a GMA major (such as iOS 13 to 14) or a breaking JS API change
- **Minor**: an SDK or adapter minor, or a new feature
- **Patch**: an SDK or adapter patch, or a fix

The CHANGELOG of each package names the SDK and adapter versions it ships.

## Automation

- **Renovate** opens PRs for the GMA SDKs and the mediation adapters. It groups each network’s Android and iOS adapter updates and labels the update type.
- **Renovate changeset** (workflow) adds a changeset to Renovate PRs with the bump from that label.
- **CI** typechecks and builds the example app from npm tarballs on both platforms. Documentation-only changes use the Pages workflow. Renovate merges patch and minor SDK updates once CI passes. Majors wait for review.
- **Release** publishes versioned packages to npm when a maintainer dispatches the workflow on `main`.

Some versions move only with NitroUI:

- `nitro-core`, `nitrogen` and `nitro-ui-*`, which Renovate groups as one PR
- `org.chromium.net:cronet-fallback` in [`packages/nitro-google-mobile-ads/android/build.gradle`](packages/nitro-google-mobile-ads/android/build.gradle), which must equal the `cronet-embedded` version in `nitro-ui-runtime`

## Mediation

Select any of the 18 official adapter integrations using the
[mediation guide](packages/nitro-google-mobile-ads/MEDIATION.md). The example
links all 18 packages so CI exercises their combined dependencies.

In the example, **Ad Inspector and overlay tests → Open Ad Inspector → Adapters**
opens Google's diagnostics. The app also displays how many adapter versions it
can read from the linked SDKs. For a full initialization check, configure the
ad sources on an AdMob app you control and use its app and ad unit IDs with a
registered test device. The included Google demo credentials are for format tests.

## Publish a release

1. Run `bun install --frozen-lockfile`, then `bun run changeset status` to review the version plan. On a version branch, run `bun run version`, refresh the workspace lockfile with `bun install --lockfile-only --ignore-scripts`, and open a version PR. Merge it after CI passes.
2. For a package name's first release, check out that version on `main`, sign in to npm as a maintainer, and run `bun run release` locally with npm 11.5.1 or later. Push the version tags with `git push --tags`. Changesets skips versions already on npm, so rerun the command if part of the first release succeeds.
3. Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) for each published package with `kazutoyo/nitro-google-mobile-ads`, `release.yml` and the `publish` environment, and allow `npm publish`. Create the `publish` environment in the repository settings. For subsequent releases, run **Release** from Actions after the version PR is merged and CI is green.

For automated SDK updates, install the Renovate app and allow auto-merge on the repository.
