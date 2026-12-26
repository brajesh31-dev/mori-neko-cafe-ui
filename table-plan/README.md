# Table Plan / Fictional Cafe Seating

[Standalone component](index.html) · [Runtime](table-plan.js) · [Stylesheet](table-plan.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#seats`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="table-plan.css">
<!-- Include the complete existing host with id="seats" from index.html. -->
<script src="table-plan.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #name | Native text maxlength30, nonempty trimmed party label. |
| #size | Native numeric input1–6, model integer requirement. |
| #tables .table | Four generated table buttons with data-occupied and disabled state. |
| #assignments .assignment | Current assignments text and native Release actions. |
| #count | Occupied guest sum and capacity of unassigned tables. |
| #undo/#reset | Native clicks; no custom event or real booking. |

## Control behavior

### Seating model and capacity distinction

Four fictional tables: Window2 seats, Corner4, Mint booth4, Long table6. Total capacity16. Initial no assignments; label field Window club and party size2. Supported party size integer1–6 and trimmed name nonempty. Each table can hold one local assignment if free and large enough; no shared table filling or multi-table splitting. Selecting table stores current label and size in private Map by table id; subsequent input edits don't change stored assignment. Duplicate party labels are allowed, so a label alone doesn't enforce identity uniqueness. Buttons disabled for occupied table, invalid draft or too-small table. Assignment release removes whole party and saves {id,party} on stack, not individual seats. Undo restores most recently released table only if currently unassigned; disabled if stack empty or top table occupied by another assignment. It does not skip blocked latest entry to restore older releases. Reset clears assignments and history and restores input defaults. No reservation time, phone, real table availability, management system or external booking.

Open seats sum all capacity of unassigned tables, not unused chairs across all tables. Three-person party on Corner4 yields3 occupied/12 open, not13. One chair unavailable because table assigned as whole. When none assigned16 open. Multiple assignment total can be <16 with zero open if all tables in use by smaller parties. This is intentional simplified capacity planning and not seating accessibility, group accommodation or physical table entitlement.

### DOM and actual model state

Keep #name native text field, #size native number min1 max6, #tables empty generated container, #assignments empty, #count, #speech, #status, #undo and #reset. Runtime creates four native button.table once and rebuilds inner title/capacity/party status each render. data-occupied string true/false, aria-label Assign [table name] table [capacity] seats. Button disabled state accounts for fit/occupied/validity. Assigned rows rebuilt with label [name]: [party label] (size) and native Release table. name/size listen to native input; after entry or release render updates totals. Source uses Number.isInteger and range, not all native validity properties. No custom event, exported map, setter or JSON export. Read native field and displayed assignments/count after existing handlers; don't mutate data-occupied alone and expect actual model change. Initial and input-only render retains prior status unless message passed, so assignment status may describe last operation while draft changed.

### Accessibility and privacy

Native labelled text/number inputs and table/release buttons support keyboard/touch. Each table visible capacity and party label/available state, assignments summary and occupied/open count supplement visuals. aria-label doesn't include assigned party label; occupied tables disabled and the actual assignment rows expose names and release action. Preserve assignments text as nonvisual route to current state. Rendering replaces release buttons without explicit focus restoration; full screen-reader/focus audit not claimed. Speech counts tables occupied, not guests. Reduced motion doesn't change capacity. Party label is local creative data; do not use actual customer identifiers unnecessarily or automatically share DOM values. No network or server persistence in original.

### Troubleshooting

If all tables disabled, check valid name/size or occupied state. Size3 cannot select Window2; use supported larger fictional table. If changing label doesn't update current assignment, stored snapshot independent. Release followed by reassign same table makes Undo unavailable for older assignment (latest item's table occupied). Releasing current assignment then undo restores latest release; no arbitrary historical selector. Reset returns all free, clears undo. If open count plus occupied less than16, unused seats at assigned tables deliberately excluded. This demo is not a real cafe seating guarantee, booking action or payment confirmation. Real reservations need explicit authorized provider workflow and verified capacity/rules.

## Verification

The existing [component-specific browser test](../tools/test-table.cjs) contains assertions for:

- Size/fit constraints and assignment of3-person party yields3 occupied/12 open; release restores0/16.
- Undo restores assignment; Reset empties assignments, rendering and viewport checks.
- No actual table booking or export exists.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, food safety, nutrition, payment or booking verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/neko-table-plan`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [cafe-host.webp](assets/cafe-host.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
