# Visit Card / Local Quiet Break Timer

[Standalone component](index.html) · [Runtime](visit-card.js) · [Stylesheet](visit-card.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#quiet`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="visit-card.css">
<!-- Include the complete existing host with id="quiet" from index.html. -->
<script src="visit-card.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #duration | Native select 5 (test),30(default),60,120 seconds. |
| #clock | Formatted remaining ceiling seconds MM:SS. |
| #progress | Native progress max1; value remaining/total. |
| #liquid | Style height=remaining fraction×95 percent. |
| #state/#start | Ready/Running/Paused/Complete, button text/aria-pressed reflect state. |
| #reset | Native reinitialization using current selected duration; no custom event. |

## Control behavior

### Countdown semantics

A fictional cafe quiet-break timer, default30 seconds. Duration choices5 seconds test,30,60,120. Internal total and remaining start30, finished false and running false. No external schedule, reminder daemon, calendar invitation, audio alarm or current visit tracking. Start toggles running and computes monotonic deadline performance.now()+remaining×1000. Each animation frame recomputes remaining max(0,(deadline-frame timestamp)/1000), draws. When remaining hits0, running false, finished true and status Quiet break complete; no audio generated. Pause recomputes remaining against actual deadline, cancels pending frame and sets state; if clicked after elapsed end, it becomes complete rather than paused. Resume preserves remaining; Start again after completion restores whole selected total then starts. Duration change immediately resets to new selection, stops active timer and finished false. Reset retains chosen duration and returns full readiness, not always30. No pause persistence beyond current page.

Formatted MM:SS uses Math.ceil remaining seconds, so displayed 00:00 not shown before actual remaining <=0. Progress value is remaining/total (decreasing), not elapsed fraction. Liquid height = fraction×95%, leaves 5% headroom even ready. Clock state READY when inactive and remaining===total, PAUSED otherwise unless finished. Very quick pause may still visually show same rounded seconds while underlying remaining lower. Timing depends on browser animation frames; hidden tabs may throttle until next frame, deadline catch-up when visible. No visibility handler, background notifications or timing guarantee.

### Native host and state access

Keep #duration select fixed values5,30,60,120, #clock, #liquid, #progress native progress max1, #state, #start, #speech, #status and #reset. Runtime draw writes clock text, liquid height, progress numeric value, state, button text and aria-pressed running. Native duration change triggers reset and button clicks toggle/reset. No custom event, public start/stop handle or exposed remaining value; a host may inspect native progress value and selected duration/state after browser frame update, use actual existing buttons and observe display changes if permitted. There is no independent event cadence and reading #clock gives rounded seconds only. Do not edit display text to change timer. Frame scheduling is local, no interval service. Existing tests use test duration5 seconds for bounded timing checks; static documentation didn't run timer.

### Accessible alternatives and troubleshooting

Native select and button standard keyboard/touch controls. Start text changes Start timer/Pause timer/Resume timer/Start again and aria-pressed tracks running. Text clock and state, native progress, status and narrative convey timing without visual liquid. Reduced-motion CSS can remove decorative transition but actual progress still frame-driven with explicit user activation. If liquid near95% at full, expected headroom. If progress decreases rather than increases, represents remaining time. If Reset after selecting5 returns5 not30, expected selected total. If duration changes during active state, it cancels old timer and ready at new duration. If pause immediately shows same seconds, display ceiling hides fractional time; progress indicates true ratio. If complete when returning to foreground, elapsed deadline caught up on frame after throttling. No audio alarm, system notification, actual table time, financial timer or health treatment. Not suitable for safety-critical timing or guaranteed scheduled alerts. No music or playback requested/introduced.

## Verification

The existing [component-specific browser test](../tools/test-timer.cjs) contains assertions for:

- Set five-second duration; start, observe progress decrease within0–1; pause holds exact value.
- Resume to 00:00/progress0; reset00:05.
- Artwork decode, viewport fit and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, food safety, nutrition, payment or booking verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/neko-visit-card`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [window-reader.webp](assets/window-reader.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
