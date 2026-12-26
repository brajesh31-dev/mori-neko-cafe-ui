/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read actual native controls and rendered DOM to build this snapshot.
 * All cafe operations are fictional local models, not orders, reservations or food guidance.
 */
export type RecipeCard = 'toast' | 'cup';
export interface ModelIngredient { name: string; base: number; amount: number; unit: string; }
/** Exact local JSON export shape; arithmetic illustration, not recipe or food safety guidance. */
export interface RecipeScaleExport { card: RecipeCard; portions: number; factor: number; ingredients: ModelIngredient[]; }
export type RecipeScaleDomObservation = RecipeScaleExport;
