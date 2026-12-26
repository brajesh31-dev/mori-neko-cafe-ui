# Original code-only distribution and verification

## Separate fictional café source and code-only archives

Mori Neko Cafe preserves six independent local browser controls and seven original WebP illustrations. All six original runtimes/styles and separately authored type-only DOM observation declarations qualify for code-only archive preparation under the original MIT software notice. The original illustrated gallery, standalone markup, original artwork, fonts, recordings and other media remain outside these archives and are retained in the source repository.

The controls are fictional café models. Counter Slip calculates fictional points, not actual charges or receipts of real orders. Layered Cup illustrates digital ratio/rounding behavior; Prep Card scales fictional ingredient values, not a tested recipe, nutritional, allergen or food safety instruction. Window Seats models local capacity, not an actual reservation. Pastry Case models bounded fictional stock, not real inventory transactions. Quiet Cup is a silent elapsed-time model, not brewing advice, pet care, an alarm or real reminder. Local text and JSON exports reproduce user-state examples; review data before sharing.

## Exact preview archive scope

| Channel | Scope | Archive count |
|---|---|---:|
| GitHub Packages | @brajesh31-dev | 7 |
| Umbrella and named individual prereleases | This repository | 7 |
| Personal npm stage-ready | @brajesh31 | 7 |
| Organization npm stage-ready | @brajesh31-dev | 7 |

Version 0.1.0 was verified public on GitHub Packages only. Preserve the existing six `neko-` individual package identities and umbrella `mori-neko-cafe-ui`. Verify registry-specific exact availability before installing. Public npm staging/publishing remains deferred for both scopes.

| Control and source guide | Umbrella entry point | Individual GitHub Packages install |
|---|---|---|
| [Counter Slip](../receipt-counter/README.md) | `./receipt-counter` | `npm install @brajesh31-dev/neko-receipt-counter@0.1.0 --registry=https://npm.pkg.github.com` |
| [Layered Cup](../drink-builder/README.md) | `./drink-builder` | `npm install @brajesh31-dev/neko-drink-builder@0.1.0 --registry=https://npm.pkg.github.com` |
| [Prep Card](../recipe-scale/README.md) | `./recipe-scale` | `npm install @brajesh31-dev/neko-recipe-scale@0.1.0 --registry=https://npm.pkg.github.com` |
| [Window Seats](../table-plan/README.md) | `./table-plan` | `npm install @brajesh31-dev/neko-table-plan@0.1.0 --registry=https://npm.pkg.github.com` |
| [Pastry Case](../snack-stock/README.md) | `./snack-stock` | `npm install @brajesh31-dev/neko-snack-stock@0.1.0 --registry=https://npm.pkg.github.com` |
| [Quiet Cup](../visit-card/README.md) | `./visit-card` | `npm install @brajesh31-dev/neko-visit-card@0.1.0 --registry=https://npm.pkg.github.com` |


Once the version is independently confirmed available, install umbrella with `npm install @brajesh31-dev/mori-neko-cafe-ui@0.1.0 --registry=https://npm.pkg.github.com`. For example, prepare exact [Counter Slip markup](../receipt-counter/README.md) before import:

```js
import "@brajesh31-dev/mori-neko-cafe-ui/receipt-counter";
import "@brajesh31-dev/mori-neko-cafe-ui/receipt-counter/style.css";
```

The individual package offers its module and stylesheet at the root and /style.css. A bundler or import map must resolve bare specifiers; stylesheet imports require a compatible bundler. These are native DOM side-effect modules with required fixed IDs, not framework components, reusable constructors or custom elements. The original source emits no CustomEvent and exposes no runtime methods. Type declarations represent actual DOM observations and local JSON shapes, not new runtime exports. Inspect native values/attributes/visible text from documented elements. Consumer markup and any imagery are external to the code archive.

## Exact-source preparation

Use Node 24.24.0 and npm 11.21.3; create fresh output directories and replace EXACT_SHA with exact reviewed main.

```sh
node tools/prepare-code-only.mjs . /tmp/mori-personal brajesh31 npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/mori-org brajesh31-dev npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/mori-github brajesh31-dev github EXACT_SHA
```

The builder asserts six allowlisted component paths, MIT code notices, package names and dependency-free manifests, then verifies exact hashes of runtime/style/declaration inputs. External media and unlisted paths are rejected; tar contents, sizes and integrity are checked. Seven archives install offline per three registry scopes with lifecycle scripts disabled; umbrella and individually installed copies must be byte-identical to original runtime/style/types.

The source contract runner exercises 26 native actions, 32 state snapshots and 371 concrete assertions, including the silent timer's actual running state without nondeterministic remaining-time assertions. It verifies no custom event emissions and no fabricated API. Installed mode uses exact original source fixture markup and local images only to exercise the actual installed JS/CSS response bytes and browser URLs. Original regression suite additionally covers existing synthetic local text/JSON downloads and time behavior. No audio generation/playback, actual purchase, actual booking or real food evaluation occurs.

## GitHub release and Pages

The manual GitHub-only publication workflow requires successful gallery/Pages, docs/type and staging archive checks for exact main. Confirm current default CodeQL and actual open alerts before dispatch. Umbrella v0.1.0 plus six named individual prerelease tags attach an exact tarball, evidence JSON and checksum. Verify actual public packages associated with this repo and every release target SHA and asset size/hash. Reconcile partial publication before retrying. Pages deployment preserves original source and adds seven canonical routes, sitemap, robots, social tags and a noindex 404 on the output only.

## Public npm staging remains deferred

The owner requested public npm submission pause pending available reservation capacity and review. No public npm submission is performed by these archives or GitHub-only workflow. When explicitly resumed, rebuild exact reviewed source, compare durable name/version/scope/registry/sha256/sha1/integrity, submit through the official staged process within available capacity, and let the owner handle required approval/2FA. Do not confuse a GitHub release with npm publication.

## Privacy and responsible demo use

Fictional points, table labels, portions, notes, stock and timer values are local browser exercise state. Avoid real financial, identity, reservation, dietary or medical information in sample data. Local exports may include user-entered state; inspect before sharing. Neither package nor gallery performs café payments, reservation, inventory service, external reminders or evaluations of food safety. [Security](../SECURITY.md) · [Privacy](privacy.md) · [Integration](integration.md) · [Testing](testing.md) · [Governance](governance.md). Original code and derived observation types retain MIT software notice; separate visual assets and third-party material are excluded. Exact checksums establish byte integrity, not validity for real-world use.

## Verified publication

Exact source commit `c52b6d852a9e9c0663f2c22e55b0b151b6ddf4a4` passed four hosted checks. Seven public GitHub Packages correctly linked to this repository and seven named prereleases were verified with all 21 attachment hashes and sizes matching exact local preparation. [Publication run](https://github.com/brajesh31-dev/mori-neko-cafe-ui/actions/runs/51983870814) passed all eight jobs. [Durable archive inventory](STAGING-INVENTORY.md) includes 21 exact archives, fourteen npm-scope archives not submitted. Seven live canonical sitemap routes verified; direct CDN bytes remain unverified because of network restrictions.
