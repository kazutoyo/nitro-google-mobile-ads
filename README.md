# nitro-google-mobile-ads

Google Mobile Ads (AdMob) for [NitroUI](https://nitro-ui.com).

| Package | Contents |
|---|---|
| [`nitro-google-mobile-ads`](packages/nitro-google-mobile-ads) | Banner, interstitial, rewarded, rewarded interstitial, app open, native, picture-in-picture and squeezeback ads |
| [18 optional mediation packages](packages/nitro-google-mobile-ads/MEDIATION.md) | One independently versioned package per ad network |

[`example/`](example) is a NitroUI app that uses every package. CI builds it for iOS and Android.

## Develop

```sh
bun install          # also prepares example/ and generates the Nitro bindings
bun run typecheck
cd example && bun run start
```

Edit specs in `packages/*/src/**/*.nitro.ts`. `nitro-ui prepare` regenerates the bindings, and `prepack` generates them for publishing, so `nitrogen/generated` is not committed.

## Versions

Each package follows its own semver, recorded with [changesets](https://github.com/changesets/changesets). Run `bun run changeset` in a PR that changes a package.

- **Major**: a GMA major (such as iOS 13 to 14) or a breaking JS API change
- **Minor**: an SDK or adapter minor, or a new feature
- **Patch**: an SDK or adapter patch, or a fix

The CHANGELOG of each package names the SDK and adapter versions it ships.

## Automation

- **Renovate** opens PRs for the GMA SDKs and the mediation adapters. It groups each network’s Android and iOS adapter updates and labels the update type.
- **Renovate changeset** (workflow) adds a changeset to Renovate PRs with the bump from that label.
- **CI** typechecks and builds the example app for both platforms. Renovate merges patch and minor SDK updates once CI passes; majors wait for a review.
- **Release** opens a "Version packages" PR from pending changesets and publishes to npm when it merges.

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

## Setup

Set these up on GitHub once:

- Install the Renovate app on the repository.
- Configure npm trusted publishing for the core and each adapter package, with this repository and `release.yml`.
- Allow GitHub Actions to create pull requests.
- Turn on auto-merge for the repository.
