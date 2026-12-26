/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read actual native controls and rendered DOM to build this snapshot.
 * All cafe operations are fictional local models, not orders, reservations or food guidance.
 */
/** Native input ratios and rendered integer millilitre data attributes. */
export interface DrinkBuilderDomState { capacityMl: number; parts: { mint: number; milk: number; berry: number }; volumesMl: { mint: number; milk: number; berry: number }; }
