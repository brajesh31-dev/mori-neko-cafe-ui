# Accessibility review

The existing pages use native inputs/buttons/output/progress, labels, descriptive illustration alt text and local status messages. This provides a practical starting point, not a formal conformance claim. Test standalone and gallery at keyboard-only, pointer/touch, zoomed and narrow layouts; inspect actual accessible names, focus and state rather than relying on visual screenshots.

## Existing behavior and acceptance cases

- **Counter Slip:** reachable Add buttons have item-specific labels; generated Remove one buttons have matching labels. At quantity 20 the Add action disables, zero lines are removed, empty receipt disables download/clear. Test focus after rerender removes the active row; check total and undo feedback without relying on color.
- **Layered Cup:** three labelled native range controls and size select; arrow keys change parts and text reports actual volumes. Verify visible names and numbers remain legible at extreme ratios, layer labels do not clip, and equal/reset preserve exact arithmetic.
- **Prep Card:** labelled card select and portions slider; double disables at six or more. Confirm amounts and factor are readable without bars; verify keyboard downloads and status feedback.
- **Window Seats:** party name/number labels, named group of table buttons, explicit occupied and open text. Check blank, whitespace, fractional, zero and over-limit inputs disable assignment; release focus may be lost when rows regenerate. Ensure unavailable state is not conveyed only by color and long fictional names wrap.
- **Pastry Case:** each serve/restock action is named; output counts and total support decorative aria-hidden pastry symbols. Verify bounds and keyboard undo under repeated updates.
- **Quiet Cup:** labelled duration, native progress and dynamic text state; start pressed state changes with running state. Keyboard pause/resume/reset must work. Status should change only on explicit transition/completion, not flood on each frame; evaluate accessible name/value for progress independently.

Gallery search filters cards, changes visible count and allows restoring the list. Preview selection updates pressed markers, frame title and focus to the preview heading. Verify Tab enters current frame, independent standalone link remains available and browser back navigation behaves naturally. Reduced-motion selection requests instant scroll. Review contrast, focus-ring visibility, 200% zoom and width 320/390/930; record actual barriers and browser versions. User data must stay fictional.

For a real barrier use the [accessibility form](../.github/ISSUE_TEMPLATE/accessibility.yml) and include synthetic steps, exact source commit and observed output. See [motion](motion.md) and [testing](testing.md).
