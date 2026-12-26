# Recipe Scale / Fictional Prep Math

[Standalone component](index.html) · [Runtime](recipe-scale.js) · [Stylesheet](recipe-scale.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#prep`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="recipe-scale.css">
<!-- Include the complete existing host with id="prep" from index.html. -->
<script src="recipe-scale.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #card | Native select toast or cup. |
| #portions | Native integer range1–10 default2. |
| #ingredients | Three rebuilt ingredient articles with model amount/unit and two-portion base. |
| #factor/#portion-out | Computed n/2 factor and selected count. |
| #double,#reset,#download | Native buttons; Double disabled above5, no event API. |

## Control behavior

### Proportional model and safe interpretation

Two existing fixed illustrative cards toast and cup, each with three labeled base entries and units of sample for two portions. For n selected whole portions1–10, factor=n/2, each quantity base multiplied by n/2. At n5 factor2.5; n10 factor5. The cards retain their own source-supplied names, base unit grams/slices/ml as displayed; this guide deliberately does not turn these examples into a usable meal or beverage recipe. They are fictional arithmetic, no actual preparation method, culinary measurement tolerance, nutritional estimate, food handling guidance, ingredient substitutions or safety conditions. Model units unchanged by scaling; no conversions or rounding rules beyond JavaScript number calculations. Switching card preserves portions. Double multiplies selected count by2 while enabled (n<=5); n5 gives10, above5 button disabled to stay in range. Reset returns two portions and toast model. Fractional factors permitted though portions integer. The bars represent selected count/10 as width, not ingredient mass or volume comparison.

### Required native DOM/state

Keep #card select toast/cup, #portions native range1–10 step1 default2, #portion-out, #factor, #ingredients empty, #speech, #status, #double, #reset, #download. Runtime rebuilds three ingredient.article nodes each with heading label, strong current amount/unit, small base note and bar. Native portion input, card change, Double/Reset/Download click. Private data() returns object with card, portions, factor, ingredients {name,base,amount,unit}; not exposed, no custom event or exported data method. To integrate, use native controls and read actual DOM field values plus rendered ingredient rows, or a separately authorized adapter. Do not rely on nonexistent recipe-change event. Changing bar width or text does not update internal model. There is no arbitrary ingredient input, nutritional data, temperature/timer or real food advice API.

### Local JSON export

Existing download reads data() for current selection and generates JSON {card,portions,factor,ingredients} with explicit base/amount/unit for each source item, pretty two-space indentation and newline. Blob application/json, suggested filename mori-neko-prep-card.json with temporary anchor and URL revoked after one second. Status fictional prep card downloaded indicates request, not confirmed file save or actual cafe order. Contains current model only (no raster artwork, customer info, recipe process, allergen or safety statement beyond fictional context). This guide does not execute download or generate a food recipe; existing original model source/artefacts preserved. Consumers should never treat scaled arithmetic as validated real preparation instructions. Public code-only distribution separate from raster gallery art and no public npm claim.

### Accessibility and troubleshooting

Native select/range/buttons allow keyboard/touch. Readable portion count, factor, amount/unit/base text and status support arithmetic without bar visuals. Bars equal widths across all entries intentionally because model count same, despite different units/quantities. Story says model card. Reduced motion doesn't change scaling. If displayed factor2.5 at five portions, correct ratio relative to base2. If Double disabled at six, doubling would exceed10. Switching model keeps selected count; Reset restores two. If quantity unit has decimal under a scale, no real-world measurement rounding or preparation guidance is provided. To interpret actual food quantities, rely on independently verified professional recipe/nutrition/food safety sources, not this mathematical UI. No external calls, kitchen device or actual food product involved.

## Verification

The existing [component-specific browser test](../tools/test-recipe.cjs) contains assertions for:

- Select five portions and verify factor2.5 and three scaled values; switch model and double.
- Existing JSON test checks portions10, factor5 and model amount equality; reset2.
- Artwork decode, viewport and page errors.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, food safety, nutrition, payment or booking verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/neko-recipe-scale`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [prep-chef.webp](assets/prep-chef.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
