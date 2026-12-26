# Mori Neko Cafe UI

**Six interactive manga-inspired cafe chapters: an illustrated menu of real local UI state.**

![Original Mori Neko Cafe illustrated cover](art/cafe-cover.webp)

[Open the Pages gallery](https://brajesh31-dev.github.io/mori-neko-cafe-ui/) · [Design notes](DESIGN.md) · [Developer handbook](docs/README.md) · [Report security concerns privately](SECURITY.md)

This collection by Brajesh Kumar turns an original fictional cafe into six independent browser interactions. A receipt is a calculated result rather than an ornamental card; a glass is a ratio visualisation rather than a static picture; a seat is a constrained model assignment rather than a booking request. Its cream paper, espresso typography, strawberry trim and mint accents connect the six experiences without forcing their distinct models into a generic dashboard.

**Scope:** the audited source baseline is commit `4a41df530618202aeebe9b5e54c73e6c3e47480e`, with six original component folders and seven existing original WebP illustrations (one cover plus one chapter each). This documentation maintenance preserves those components, runtime and art. The current public deployment and any future release must be verified separately; a source count is not a hosted test result or registry inventory.

## Contents

- [Chapter library](#chapter-library)
- [Interaction contracts](#interaction-contracts)
- [Getting started](#getting-started)
- [Independent embedding](#independent-embedding)
- [Local source archives](#local-source-archives)
- [Visual and accessibility conventions](#visual-and-accessibility-conventions)
- [Verification and deployment](#verification-and-deployment)
- [Privacy and scope](#privacy-and-scope)
- [Documentation and maintenance](#documentation-and-maintenance)
- [Release and licensing](#release-and-licensing)

## Chapter library

Every entry points to its own working HTML and source-specific guide. All six are existing chapters, not promised additions.

| Chapter | Model | Interactive preview | Guide |
| --- | --- | --- | --- |
| Counter Slip | Bounded quantity and exact fictional point totals | [Demo](receipt-counter/index.html) | [Guide](receipt-counter/README.md) |
| Layered Cup | Three positive ratios and exact rounded volume | [Demo](drink-builder/index.html) | [Guide](drink-builder/README.md) |
| Prep Card | Scaling a two-portion fictional card | [Demo](recipe-scale/index.html) | [Guide](recipe-scale/README.md) |
| Window Seats | Capacity-constrained local table assignment | [Demo](table-plan/index.html) | [Guide](table-plan/README.md) |
| Pastry Case | Bounded sample counts, history, local JSON | [Demo](snack-stock/index.html) | [Guide](snack-stock/README.md) |
| Quiet Cup | Elapsed local personal break timer | [Demo](visit-card/index.html) | [Guide](visit-card/README.md) |

![Original chapter illustration for fictional cafe seating](table-plan/assets/cafe-host.webp)

## Interaction contracts

### Counter Slip

Four invented menu entries have fixed integer point costs. Each entry holds zero through twenty units. Add creates a receipt line or increases its existing quantity; remove subtracts one; totals are the sum of quantities and quantity-times-price. Clear saves the preceding vector, so undo restores it. An empty receipt disables clear and download; undo depends on history. The text download bears a fictional receipt heading, actual nonzero lines and point total, and explicit no-order/no-payment notice. It cannot charge money or submit an order.

### Layered Cup

Three native sliders each range from one to ten parts. The chosen model glass is 240, 360 or 480 ml. Compute exact proportional volumes, floor each, allocate remaining integer units by descending fractional remainder with stable original order for ties. Each rendered layer uses the unrounded ratio; its data attribute and text expose the integer volume. Their sum equals the selected glass size. Equal layers sets each slider to four; restore returns the original size and ratios. This is a mathematical model, not a real recipe or allergy statement.

### Prep Card

Choose one of two invented cards and an integral one-through-ten portion count. Each amount is base times portions divided by two. Double is disabled above five; restore returns two portions and the first card. The JSON contains the actual card key, portions, factor and ingredient names/base/amount/unit fields. The bars show portion count relative to ten, not nutrition or cooking progress. These values demonstrate multiplication only; do not use them for food preparation.

### Window Seats

Four local tables have capacities two, four, four and six. A nonempty trimmed party name and integer size one through six enable only available tables which fit. Each table stores one party; the occupied count is the sum of party sizes. The open count is the sum of capacities of unassigned tables, not sixteen minus occupied: spare seats in assigned tables are unavailable. Release remembers the assignment; undo restores the most recent release only while its table remains free. Clear resets assignments and release history. A typed name is rendered as literal text. Nothing is a reservation, operational seating plan or customer record.

### Pastry Case

Three sample trays start with five, four and three units, each capped at eight. Every successful serve or restock snapshots the complete vector; the artwork-like DOM symbols correspond exactly to the new quantities. Buttons disable at bounds; undo restores the preceding counts; restore samples is itself undoable. Download exports current item names, IDs, counts, capacities and total. No actual stock system, food handling, ordering or purchasing is connected.

### Quiet Cup

The native duration selector offers 5, 30, 60 and 120 seconds; default is 30. Start sets a monotonic local deadline, requestAnimationFrame derives remaining time, and pause freezes actual remaining duration. Resume establishes a new deadline. At completion, the clock reaches zero, progress reaches zero, and the button offers restart. Reset or selecting duration cancels the prior scheduled frame and restores ready state. The cup fill reflects remaining fraction. There is no audible alarm, notification, background service or guarantee of timing while a browser is suspended; this is not a brewing, animal-care or safety timer.

## Getting started

Clone or obtain the authorized source repository; serve its root with a local static server. For example:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open the loopback server in your browser and choose a chapter. The gallery creates a single selected iframe and offers a standalone link. Relative asset paths work when chapter folders remain intact. Search filters the chapter list by name, folder, description and model label, not actual entries in chapter state. Selecting a chapter reloads the iframe; its earlier local edits are not retained by the gallery.

## Independent embedding

These are standalone HTML/CSS/JS demos with native controls, not registered custom elements, component-framework modules or a documented JavaScript event bus. Integration starts with a complete chapter folder and an appropriately titled iframe or standalone link. Each script binds its expected root and named DOM IDs. Do not concatenate multiple chapters into one global document: IDs and style rules may collide. Keep state inside separate frames.

The [integration guide](docs/integration.md) specifies actual selectors, native events, exported structures and observed state. Existing scripts do not dispatch custom component events. An application requiring a formal API, form association or persistence must provide a separately reviewed adapter, not assume one exists.

## Local source archives

The existing package manifests describe **illustrated local source archives**. The commands below are offline packaging examples from the repository root; they do not publish to npm or any registry.

```sh
npm pack . --offline --ignore-scripts
npm pack ./receipt-counter --offline --ignore-scripts
npm pack ./drink-builder --offline --ignore-scripts
npm pack ./recipe-scale --offline --ignore-scripts
npm pack ./table-plan --offline --ignore-scripts
npm pack ./snack-stock --offline --ignore-scripts
npm pack ./visit-card --offline --ignore-scripts
```

Install a locally authorized archive using its actual filename, for example `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. Serve the installed package directory; downloading/installing it does not turn the page into an imported element. Existing full-source archives contain artwork and must not be mistaken for any separate original-code-only release. See [release planning](docs/release-planning.md) for the distinction.

## Visual and accessibility conventions

The illustrated pane introduces each fictional interaction; adjacent working controls and text describe actual state. Native button, range, select, number and progress elements retain keyboard semantics; dynamic notices use status roles. State transitions include bounded controls, undo where applicable and timer pause/reset. Gallery search and preview selection use labels and pressed state; preview selection moves focus to the title. Test focus after regenerated receipt/assignment rows, text equivalents, contrast, narrow viewports and reduced motion independently; existing markup does not establish universal conformance.

The [design system](DESIGN.md) describes visual and motion causality; [accessibility](docs/accessibility.md) and [motion](docs/motion.md) provide reviewable scenarios.

## Verification and deployment

The source includes six chapter browser tests and a gallery test, orchestrated by [verify-all](tools/verify-all.cjs), and a separate [local archive install gate](tools/verify-pack.sh). The baseline [GitHub Actions workflow](.github/workflows/gallery.yml) installs a pinned browser runtime, verifies browser behavior and offline archive installations, assembles the manifest allowlist and deploys Pages on main only after successful verification. See [testing](docs/testing.md). Report exact commit, run and actual outputs rather than assuming a historical assertion passed today.

Documentation/source syntax inspection is not a browser run; browser tests are not a complete accessibility certification or security audit. This maintenance draft does not claim a newly successful hosted build, actual publication or package availability.

## Privacy and scope

All chapter data is fictional and local to its document. The scripts do not implement tracking, network requests, durable state, real ordering, payments, booking, food preparation, allergy/nutrition guidance, food safety or animal handling. Hosting services may maintain ordinary access logs independently. Local exports contain actual model values; review files before sharing. Use invented party names and never introduce personal customer data, payment credentials or real orders. The cafe theme places cats in separate resting scenes, not practical animal/food handling advice.

## Documentation and maintenance

- [Architecture](docs/architecture.md): source layers, data flow and lifetimes.
- [Integration](docs/integration.md): exact native interaction contracts.
- [Accessibility](docs/accessibility.md), [motion](docs/motion.md), [privacy](docs/privacy.md).
- [Testing](docs/testing.md), [release planning](docs/release-planning.md), [governance](docs/governance.md).
- [Contributing](CONTRIBUTING.md), [support](SUPPORT.md), [conduct](CODE_OF_CONDUCT.md), [security](SECURITY.md), [changelog](CHANGELOG.md).

## Release and licensing

Preserve existing original source, illustrated assets and their associated notices. [MIT license](LICENSE) is the existing original source license; it is not proof of rights to additional third-party material. Any future code-only publication must review exact contents, provenance, version and install evidence and exclude gallery artwork/media. No actual npm registry submission is represented by these instructions. Existing chapters and names remain unchanged.

## Installable original-code previews

See the [distribution guide](docs/DISTRIBUTION.md) for six neko-prefixed individual installs, umbrella entries, native DOM observation types, archive integrity and public npm staging deferral. The illustrated fictional café gallery remains separate. This does not represent real orders, food safety or an alarm service. Install only when the exact scope version is confirmed public.

### Verified v0.1.0 original-code distribution

Six original neko-prefixed packages and umbrella are now verified public through GitHub Packages. [Seven named prereleases](https://github.com/brajesh31-dev/mori-neko-cafe-ui/releases) have all 21 exact attachments verified. [Publication run](https://github.com/brajesh31-dev/mori-neko-cafe-ui/actions/runs/51983870814) · [Durable archive inventory](docs/STAGING-INVENTORY.md) · [Distribution guide](docs/DISTRIBUTION.md). Fourteen public npm archives are stage-ready only, none submitted. Accurate type-only native DOM observations, original local fictional café behavior and artwork preserved; direct CDN byte checks unverified.
