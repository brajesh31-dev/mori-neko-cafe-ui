# Mori Neko Cafe design system

The six-chapter original manga cafe uses cream paper, espresso type, strawberry trim, mint highlights, striped-awning motifs and clear editorial panels. The scene is a fictional place: restful cats appear apart from food preparation. Artwork is an original visual introduction, not a background painted over controls or instructions for handling animals, allergies, real recipes or kitchens.

![Existing illustrated cover](art/cafe-cover.webp)

## Interaction is the visual language

| Chapter | Physical metaphor | Source-backed feedback |
| --- | --- | --- |
| [Counter Slip](receipt-counter/index.html) | Printed receipt | Actual nonzero lines, quantity, integer points and disabled actions |
| [Layered Cup](drink-builder/index.html) | Glass with colored liquid layers | Unrounded proportional heights and separately rounded actual volume |
| [Prep Card](recipe-scale/index.html) | Measurement card | Actual scaled amount, factor and relative portion bar |
| [Window Seats](table-plan/index.html) | Table plan | Occupancy data attribute, text party/size and available table capacities |
| [Pastry Case](snack-stock/index.html) | Display trays | Actual number of decorative tray symbols and bounded stock numbers |
| [Quiet Cup](visit-card/index.html) | Emptying cup | Monotonic remaining duration determines fill, progress and clock |

A chapter should have its own cause-and-effect rhythm, not share a decorative animation pretending to be a calculation. At rest the controls describe the model; a user gesture changes native state or bounded closure state; then texts, visual geometry and status follow. Undo restores actual prior vectors where supported. The timer's motion is time itself, not fake progress.

## Hierarchy and responsive behavior

Read the introductory figure and heading, identify the action area, then see synchronous output. Keep text labels and sufficient contrast even where colors encode layers or occupied state. Preserve the existing art and native control styling. At narrow widths, test actual controls and generated rows, not merely the cover; long synthetic party names and receipt line wrapping must not hide actions. Illustrations have descriptive alt text; symbols expressing a tray count are hidden from assistive technology in favor of counts.

No new chapter, new visual asset, reproduction of music or audio is part of this maintenance. See [architecture](docs/architecture.md), [motion](docs/motion.md), [accessibility](docs/accessibility.md) and [testing](docs/testing.md).
