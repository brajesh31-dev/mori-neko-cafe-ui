/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read actual native controls and rendered DOM to build this snapshot.
 * All cafe operations are fictional local models, not orders, reservations or food guidance.
 */
export type ReceiptMenuItem = 'Mint milk' | 'Berry toast' | 'Cocoa cloud' | 'Cat cookie';
export interface ReceiptLineObservation { item: ReceiptMenuItem; quantity: number; points: number; }
/** Fictional points only, no real price, payment or order. */
export interface ReceiptCounterDomState { itemCount: number; totalPoints: number; lines: ReceiptLineObservation[]; canUndo: boolean; }
