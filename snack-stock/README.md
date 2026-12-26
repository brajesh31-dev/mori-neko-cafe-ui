# Snack Stock / Display Case Inventory

[Standalone component](index.html) · [Runtime](snack-stock.js) · [Stylesheet](snack-stock.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#case`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="snack-stock.css">
<!-- Include the complete existing host with id="case" from index.html. -->
<script src="snack-stock.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| Generated stock row buttons | Native Serve/Restock per Cat cookie, Berry bun, Crumpet. |
| Tray .treat[data-kind] | One decorative glyph per current local stock unit, fixed kind cookie/berry/crumpet. |
| Stock row output, #total | Per-category count/8 and aggregate count/24. |
| #undo,#reset,#export | Native clicks; no custom event or external inventory. |

## Control behavior

### Fictional inventory model

Fixed three catalog entries Cat cookie kind cookie default5, Berry bun kind berry default4, Crumpet kind crumpet default3. Each tray capacity8 and overall max24; initial total12. Serve decrements category count by1; Restock increments by1; bounds0–8 guarded, button disabled at respective edge. Other categories unaffected. Before each valid stock change history copies complete three counts. Undo restores last count snapshot (including reset), no redo. Reset pushes previous counts then restores5,4,3; Undo after Reset reverts to before Reset. No new SKU/category, reorder amount, automatic low-stock service, actual serving, dietary content, food dates, shelf life, real product availability or physical inventory update. Reload resets local model. Counts are illustrative items, not verified sellable portions or safe food.

### Runtime host structure and native interactions

Keep empty #trays and #stock-controls, #total,#speech,#status,#undo,#reset,#export. Source creates three article.tray with title and .treats[data-kind], three div.stock-row with title, Serve, output and Restock. Accessible labels Serve Cat cookie / Restock Cat cookie etc. Render replaces decorative .treat spans in each tray; count one glyph per item and each aria-hidden. Output text count /8 and total text count /24. Buttons persist and update disabled state. Native click triggers local change and stores history; rejected guard no new render. Undo button disabled when history empty. No emitted CustomEvent or exposed stock model; host reads native outputs or counts actual .treat by kind after action. Don't count both container and child data-kind: only .treat spans represent units. DOM counts are result, not input; adding/cutting spans does not change internal stock. No connection to fictional receipt-counter state; each separate page owns its own local model.

### Existing JSON export

Export permitted even if all stock zero. Existing click maps catalog and current stock to {items:[{name,id,count,capacity:8}],total} in fixed catalog order, pretty JSON with two-space indent plus newline, application/json Blob, suggested filename mori-neko-stock.json, object URL revoked one second later. File contains no customer identity, supply costs, food-safety date, actual ingredients, raster artwork, expiry, history or pending orders. Status fictional stock downloaded means requested browser file only, not confirmed disk save or remote inventory transfer. No export executed in this documentation pass. Future code-only package separate from original illustration and no npm publication asserted.

### Access, state cues and troubleshooting

Native labelled Serve/Restock, Undo and Reset work via keyboard/touch. Row output explicitly reports count/8, total count/24 and status, so decorative glyph shapes aren't necessary. At zero Serve disabled, at8 Restock disabled; reset restores stock even if previously maxed, and Undo available afterwards. Reduced motion preserves glyph counts. If total changes without each other category changing, correct independent counts. If Undo available with prior reset, it reverts reset as one operation not all history. If count of [data-kind=cookie] includes a .treats container, use specific .treat query. Export report is illustrative only, not actual food availability, spoilage, allergy or serving guarantee. Real cafe management requires authenticated inventory records, permissions and handling rules beyond this local UI. No physical snacks served, stocked or ordered by the source or docs.

## Verification

The existing [component-specific browser test](../tools/test-stock.cjs) contains assertions for:

- Initial12 glyphs; serve cookie→4, undo restores12; additional stock changes total11.
- Existing JSON export verifies total11 and category data; reset count12.
- Illustration decode, viewport fit, page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, food safety, nutrition, payment or booking verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/neko-snack-stock`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [pastry-keeper.webp](assets/pastry-keeper.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
