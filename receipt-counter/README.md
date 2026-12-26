# Receipt Counter / Fictional Cafe Slip

[Standalone component](index.html) · [Runtime](receipt-counter.js) · [Stylesheet](receipt-counter.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#counter`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="receipt-counter.css">
<!-- Include the complete existing host with id="counter" from index.html. -->
<script src="receipt-counter.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #menu buttons | Native clicks Add Mint milk / Berry toast / Cocoa cloud / Cat cookie; disabled for that item at20. |
| #lines | Rebuilt receipt lines, data-item zero-based catalog index, remove-one native button. |
| #quantity and #total | Current item quantity sum and fictional points sum. |
| #undo/#clear/#download | Native click actions; no custom event or public order interface. |

## Control behavior

### Fictional item and points model

Four fixed menu examples with point values: Mint milk4, Berry toast6, Cocoa cloud5, Cat cookie3. These points are made-up, not currency, actual prices, rewards balances or payable amounts. Initial quantity0 for each. Add increments one item, maximum20 per item, not a cap across all four. Each change stores a copy of all quantities before update; remove-one decrements only that menu row and disappears at zero. Points sum quantity×fixed item rate; count sums quantities. Example two Mint milk (8 points) plus one Berry toast (6) gives three items/14 points. Clear pushes old quantities as snapshot then resets all zero. Undo pops most recent tracked edit including clear and restores all quantities; no redo. Add when item at20 disabled and private change handler guards both bounds. No stock checks, billing, discounts, taxes, customer details, real food preparation, checkout or payment initiation. Reload clears local model.

### Actual native DOM and state retrieval

Keep #menu empty, #lines empty, #quantity, #total, #speech, #status, #undo, #clear, #download. Runtime generates one menu row/button per item; each render rebuilds receipt line only for nonzero quantity with data-item catalog index, text quantity×name, points and native Remove one [name]. Add buttons persist and update disabled state; receipt row buttons rebuilt. Undo disabled when no history, Clear/Download disabled when zero total items. Render writes textual state after each legal action. There is no custom change event, exported totals function, public order object or external service interface. The private totals object is used internally to render/download; application may inspect native rendered #total/#quantity and line data after action but shouldn't simulate payment from them. Do not edit DOM totals as substitute for model input. Dynamic list recreation does not explicitly restore focus after removing one, so full focus audit isn't claimed.

### Local receipt export

Existing Download action formats plain UTF-8 text: MORI NEKO / FICTIONAL RECEIPT header, catalog-order nonzero item lines quantity × name =points, TOTAL numeric POINTS, and No real order or payment. Each line separated by newline, with final newline. Creates Blob text/plain;charset=utf-8, temporary anchor suggests mori-neko-receipt.txt, revokes URL after one second. Status says Pretend receipt downloaded; indicates browser download requested and not confirmed file persistence, transmission, fiscal receipt or proof of payment. No customer names/location/cart identifiers stored. This documentation neither creates receipt file nor executes download. Future code-only package does not implicitly include gallery artwork.

### Keyboard/accessibility and troubleshooting

Native Add and Remove buttons carry item-specific accessible labels, normal Tab/Space/Enter activation. Receipt quantities and points text, overall count/total/status and speech communicate independently of decorative printed slip. Color and animation not source of truth. Reduced motion preserves totals. If Add disabled, that item reached20 while other item choices may remain available. If remove row disappears, count zero intended. If Undo enabled with zero items, previous clear/remove can be reversed; Undo does not affect any real transaction. If points total seems inconsistent, compare quantities times fictional rates, not real menu prices. Download unavailable on empty receipt; choose an example first if independently using original demonstration. Extending to real commerce requires separate validated financial model and authorization; never represent this receipt as a payment acknowledgment or actual order.

## Verification

The existing [component-specific browser test](../tools/test-receipt.cjs) contains assertions for:

- Add sample items total14, remove to10, undo14, clear0.
- Existing text export test checks exact item line two Mint milk and TOTAL14 points, suggested filename.
- Artwork decode, viewport and errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, food safety, nutrition, payment or booking verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/neko-receipt-counter`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [counter-barista.webp](assets/counter-barista.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
