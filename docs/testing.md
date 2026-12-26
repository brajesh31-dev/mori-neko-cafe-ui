# Verification and evidence

The audited baseline is source commit 4a41df530618202aeebe9b5e54c73e6c3e47480e. The existing [verify-all](../tools/verify-all.cjs) finds exactly seven named browser tests and runs each; the [workflow](../.github/workflows/gallery.yml) pins Playwright 1.56.0, installs Chromium shell, runs browser tests and clean archive installs before assembling Pages. The presence of assertions is not evidence of a fresh pass. Record actual hosted commit/run and outcomes.

| Test source | Existing assertions reviewed | Additional acceptance cases to inspect |
| --- | --- | --- |
| [Receipt](../tools/test-receipt.cjs) | Integer totals 14/10/14, exported actual receipt, clear zero | All four bounds, undo clear, regenerated focus |
| [Cup](../tools/test-drink.cjs) | Model volumes [103,180,77], actual relative geometry, reset | Largest remainder ties, extremes, all selected capacities |
| [Prep](../tools/test-recipe.cjs) | Factor 2.5, scaled amounts, exported JSON, reset | Native keys, double guard, both cards |
| [Table](../tools/test-table.cjs) | Assignment text, occupied/open counts, release/undo/reset | Invalid size, whitespace, last release blocked by reused table |
| [Stock](../tools/test-stock.cjs) | Actual tray symbol counts, undo, JSON totals and reset | Bounds 0/8, undo reset, maximum total 24 |
| [Timer](../tools/test-timer.cjs) | Five second duration, progress changes, paused stable, completes zero, reset | Reset during running, duration switch, re-start after completion |
| [Gallery](../tools/test-gallery.cjs) | Six cards, search/empty restore, preview selection and iframe interaction | Focus, same-origin sizing, no horizontal overflow |

The tests exercise real standalone browser pages at 930, 390 and 320 widths and check page errors. Confirm exact test implementation before extending coverage. Manual accessibility review should include reduced motion, screen reader status/name, zoom, color contrast, focus after DOM replacement and long synthetic party labels. The timer uses a silent local visual countdown; no audio generation or playback is required.

## Distinct gates

1. Source manifest enumeration: exactly six chapters and seven existing WebP.
2. JavaScript parse checks: chapter scripts and gallery. Syntax alone does not establish correct interaction.
3. Browser checks: actual state, keyboard/pointer, downloaded byte content, geometry, timer transitions, narrow screens.
4. [Archive install verification](../tools/verify-pack.sh): packs exact existing source manifest, installs in fresh temporary dirs offline, checks required files/art. This is not a registry or code-only release gate.
5. Hosted Pages assembly: copies root manifest allowlist, deploy job restricted to main and successful verification. Check public routes and exact deployment separately.
6. A separate original-code-only release requires own allowlist, exclusion of artwork/media, clean archive installs and checksums; never infer from the illustrated source test.

Do not run browser installers as part of a read-only documentation audit. State skipped/blocked tests precisely. For current evidence record commit, environment, actual command, run identifier, exit status and observed output. No invented issues, check results or release claims. See [CONTRIBUTING](../CONTRIBUTING.md), [release planning](release-planning.md).

## Verified exact-source evidence

For commit `c52b6d852a9e9c0663f2c22e55b0b151b6ddf4a4`, [source/browser/Pages checks](https://github.com/brajesh31-dev/mori-neko-cafe-ui/actions/runs/51983033669), [docs and strict types](https://github.com/brajesh31-dev/mori-neko-cafe-ui/actions/runs/51983033688), [archive and installed-browser checks](https://github.com/brajesh31-dev/mori-neko-cafe-ui/actions/runs/51983033578), and [default CodeQL](https://github.com/brajesh31-dev/mori-neko-cafe-ui/actions/runs/51983032893) passed. Six native DOM contracts cover 26 actions, 32 state snapshots and 371 assertions in source and both installed forms; zero custom emissions, timing mode checked without nondeterministic remaining-time assertion. Existing safe local exports remain covered by source tests. All 21 offline archive installations and 108 original installed-byte checks passed. Seven live canonical sitemap routes verified, no audio playback or actual commercial activity. Zero open code/dependency/secret alerts observed at verification, not a guarantee of future security.
