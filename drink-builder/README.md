# Drink Builder / Model Layers

[Standalone component](index.html) · [Runtime](drink-builder.js) · [Stylesheet](drink-builder.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Native interaction contract](#native-interaction-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

The standalone page is a framework-free native DOM control, with one classic self-running script. Its fixed host selector is `#cup`. Load the complete existing [index.html](index.html) host, keep its actual IDs and local asset paths, and attach stylesheet/runtime when host exists. The original uses existing native events; there is no exported JS class, custom element, public mount/destroy API, or custom event. Dynamic nodes are built once, so avoid duplicate script loads or multiple roots with the same ID. Separate standalone pages/iframes give isolation because selectors and stylesheet are page-based.

```html
<link rel="stylesheet" href="drink-builder.css">
<!-- Include the complete existing host with id="cup" from index.html. -->
<script src="drink-builder.js" defer></script>
```

This outline is not a partial replacement for required HTML. It points to the complete original host. Consumers should read native input values and the actual rendered DOM outputs after the existing handler runs. A listener on the root may observe native bubbling inputs/clicks; if observing state after nested handlers, defer reading until rendering completes. Do not assume every user action emits a model event. A custom adapter would be a new integration, not part of original source. No custom event or event.detail payload is claimed.

## Native interaction contract

| Native input or rendered state | Meaning |
| --- | --- |
| #size | Native select 240,360 or480 millilitres. |
| #mint,#milk,#berry | Native range1–10 whole parts; #*-out reports selected parts. |
| #mint-layer,#milk-layer,#berry-layer | data-ml integer allocated volume; flexBasis percent raw ratio. |
| #volumes,#capacity,#status | Actual per-layer rounded values/percent, size and sum. |
| #equal/#reset | Native click actions; no custom event and no export. |

## Control behavior

### Largest remainder allocation

Three fictional labels mint, milk, berry and positive integer parts1–10. Selected cup capacity240/360/480ml. For each part, raw volume=part/sum(parts)×size. Start by floor each raw volume to integer ml, compute capacity minus sum floors, distribute remaining one ml each to layers ordered by largest fractional remainder (ties favor earlier layer index mint,milk,berry). This avoids sum rounding mismatch. Default size240 and parts3,5,2 (sum10) yields72/120/48 ml. Example size360 parts4,7,3 (sum14) gives exact≈102.857,180,77.143; floors102/180/77 with one ml left, mint gets extra, final103/180/77. This is mathematical partition of modeled capacity, not actual ingredient recipe, nutrition, serving safety, liquid measurement, temperature, density, allergens or real instructions for drink preparation. All supported parts positive so no zero denominator; invalid injected non-native values not part of supported flow.

Equal button sets all three parts4, keeping capacity unchanged. Reset restores240 and3/5/2. Equal volumes for supported selected capacities divisible by3; 240 gives80 each. Capacity changes don't mutate parts. Percentage display to one decimal may sum to99.9/100.1 from rounding while integer volumes always sum exactly size. Layer visual uses raw fractional part percentage as flexBasis; not rounded ml percentage. Thus at 103ml example first raw flexBasis4/14≈28.571%, not103/360. Raw ratio and discrete displayed allocation distinction intentional.

### Native markup and ownership

Keep #size native select 240/360/480, #mint/#milk/#berry native ranges, outputs #mint-out/#milk-out/#berry-out, the three named layer elements #mint-layer/#milk-layer/#berry-layer, #volumes empty container, #capacity,#speech,#status,#equal,#reset. Script rebuilds three <p> in volumes from current inputs; each layer flexBasis set raw ratio%, flexGrow0 flexShrink0 and data-ml integer string. Range input native input, size native change and buttons native click. No CustomEvent dispatch, exported allocation function, snapshot model or file download. An integrating host may use actual native field values and rendered layer datasets/volume text after event handling. Changing only CSS or text is not supported state mutation. There is no add ingredient, zero parts, arbitrary cup, units conversion or nutrition interface.

### Accessible state and troubleshooting

User can adjust native sliders with keyboard/touch, choose native size, equalize or reset. Text part output and volumes with percentages convey ratios without distinguishing layer colors. Capacity and status confirm integer total; story names modeled size. Preserve three textual values and labels when styling; layer graphics alone insufficient. Reduced motion retains allocation. If displayed percentages sum slightly off100, rounding normal; check exact sum data-ml. If first layer visual height not exact displayed integer ml proportion, intended raw-ratio representation. Equal doesn't reset cup, Reset does. At extreme supported ratios each layer still positive. No real dispenser, cafe service or external sensor updated by changes. For genuine beverage recipe or allergy/safety questions use independent authoritative information; this model is an arithmetic example, not a validated nutritional serving.

## Verification

The existing [component-specific browser test](../tools/test-drink.cjs) contains assertions for:

- Default allocation and changed ratio/size case counts103/180/77.
- Raw layer height first approximately4/14×100; equal and reset240.
- Artwork decode, viewport and errors. No actual drinks prepared.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, registry submission, food safety, nutrition, payment or booking verification, or accessibility certification is claimed here. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/neko-drink-builder`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [layer-barista.webp](assets/layer-barista.webp).

This control is a candidate for future original-code-only JS/CSS/types packaging. The baseline manifest includes artwork and is therefore not an appropriate public code-only allowlist. The user defers public npm publication. Any approved future distribution must verify the exact allowlist, exclude artwork, and test the artifact and installation. The complete illustrated demo remains in source/Pages; any consumer of code-only runtime must provide its own authorized host artwork and matching original DOM structure. A reserved name is not evidence of a registry release.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
