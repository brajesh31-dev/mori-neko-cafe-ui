# Integration: current native DOM contracts

The source consists of immediately invoked scripts bound to existing markup, not importable component classes. A host can link to a standalone route or embed a complete same-origin chapter with a clear title, for example:

```html
<iframe title="Mori Neko fictional receipt" src="../receipt-counter/index.html"></iframe>
```

The relative route assumes a document one level below the repository root. Serve the folder tree intact. There is no custom event bus, exported class, setter, form-associated API or persistence contract. Native click/input/change update chapter-private models. If testing via DOM, dispatch the normal native event after setting input values; changing a property alone is insufficient. Don't call inaccessible closure functions or claim arbitrary markup compatibility.

## Actual selectors and behavior

| Chapter script | Root and inputs | Observable outputs |
| --- | --- | --- |
| [Counter](../receipt-counter/receipt-counter.js) | #counter; generated menu/remove buttons, undo/clear/download clicks | #lines rows, #quantity, #total, #status |
| [Cup](../drink-builder/drink-builder.js) | #cup; #mint/#milk/#berry input, #size change, equal/reset clicks | #volumes, layer dataset.ml, flexBasis, #capacity/#status |
| [Prep](../recipe-scale/recipe-scale.js) | #prep; #portions input, #card change, double/reset/download | #ingredients, #factor, #portion-out/#status |
| [Seats](../table-plan/table-plan.js) | #seats; #name/#size input, generated table/release buttons, undo/reset | occupied data attributes, #assignments, #count/#status |
| [Stock](../snack-stock/snack-stock.js) | #case; generated serve/restock, undo/reset/export clicks | .treat DOM nodes, output counts, #total/#status |
| [Timer](../visit-card/visit-card.js) | #quiet; #duration change, start/reset clicks | #clock, #progress, #state, #start aria-pressed, #liquid height |

## Model invariants

Receipt quantities remain integers 0–20 independently. Removed lines vanish at zero; total is integer model points, not currency. Clear and successful single changes are undoable. The receipt download is disabled at zero.

Cup slider inputs are positive 1–10; size is one of 240/360/480. Largest-remainder allocation uses descending fraction then ascending original index; integer volumes sum exactly to size while CSS depicts exact ratios. Restore defaults 3:5:2 at 240; equal selects 4:4:4 without changing size.

Prep portions are 1–10, factor portions/2; double only when current portions <=5, reset chooses the first card and two portions. Each ingredient row's amount is calculated from the actual selected sample. No inference of dietary content or preparation guidance.

Seats require trimmed nonempty name and integral size 1–6. Free table capacity must fit; one assignment per table. Occupied counts the sum of assigned party sizes; open counts only wholly unassigned table capacities. Undo restores last release unless that table has been reused, and the most recent blocked release prevents undo. Reset clears both assignments and release history. Names are displayed via textContent, not HTML.

Stock vector bounds 0–8, tray symbols are derived from counts, maximum combined total 24. Successful serve/restock and restore snapshot previous state. Undo replaces the full vector; reset does not clear its undo history.

Timer uses ceiling of remaining seconds for clock display, liquid height 95% times fraction and native progress max 1. READY/RUNNING/PAUSED/COMPLETE are derived; pressed is true only while running. Duration changes cancel previous frame, reset state and start no new timer.

## Local file contracts

| Action | Filename | Exact contents |
| --- | --- | --- |
| Receipt download | mori-neko-receipt.txt | UTF-8 fictional heading, nonzero quantity × item = points lines, TOTAL points, no real order/payment notice, trailing newline |
| Prep download | mori-neko-prep-card.json | card, portions, factor, ingredients array of name/base/amount/unit |
| Stock download | mori-neko-stock.json | items array of name/id/count/capacity, total |

JSON is pretty-printed with two-space indentation and a trailing newline. The three exports reflect actual current state at the moment of click, use a temporary local object URL and no upload. Cup, seats and timer have no export action. No file should contain real payment information or actual booking data; use synthetic samples.

See [architecture](architecture.md), [privacy](privacy.md), [accessibility](accessibility.md), [testing](testing.md) and the individual chapter guides in the [catalog](../README.md).
