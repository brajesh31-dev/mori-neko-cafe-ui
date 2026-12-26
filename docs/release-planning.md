# Source archives and release planning

The existing manifests describe v0.1.0 illustrated standalone source. Root scope @brajesh31-dev/mori-neko-cafe-ui and six chapter manifests include code, documentation, original WebP and notices. Existing local packaging and installation gate intentionally requires artwork. Separate future original-code-only distribution must not reuse these full-content archives unchanged.

## Eligibility and isolation

Each of the six chapter JS files uses local DOM and CSS state without embedded WebP URLs or external media fetches. This makes all six plausible candidates for separately reviewed original-code-only archives, not proof of all rights or a public package listing. Code-only packages need exact local JS/CSS/native-markup contract, notices and honest install documentation. Gallery, original illustrated HTML/art, WebP, user exports and unrelated test data must remain outside any code-only allowlist. A consumer supplies authorized artwork or an independently reviewed markup adapter; code is not a drop-in custom element.

## Evidence before distribution

- Inspect each source file and confirm original ownership and license boundary; respect existing notices.
- Establish distinct explicit allowlists and verify tar inventory, manifest version, exact name and no art/audio/media. Avoid implicit recursive copying of source folders.
- Install exact archives offline in clean directories and verify expected runtime files; use actual hashes/checksums. Verify real component behavior separately.
- Build current Pages release only after exact source and hosted gates; verify live gallery and standalone paths separately.
- Record exact commit and distribution version. Any external registry/release publication requires applicable authorization; no public npm submission under current scope.
- Do not treat existing local packaging commands, source manifests, previous run or candidate count as proof of current registry availability.

The three local file outputs are fictional end-user downloads, not release assets. No real receipts, personal party names or inventory records belong in releases. See [testing](testing.md), [governance](governance.md), [LICENSE](../LICENSE).
