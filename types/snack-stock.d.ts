/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read actual native controls and rendered DOM to build this snapshot.
 * All cafe operations are fictional local models, not orders, reservations or food guidance.
 */
export type SnackId = 'cookie' | 'berry' | 'crumpet';
export interface SnackStockItem { name: string; id: SnackId; count: number; capacity: 8; }
/** Exact local JSON export shape; not actual inventory or food guidance. */
export interface SnackStockExport { items: SnackStockItem[]; total: number; }
export interface SnackStockDomState { counts: Record<SnackId,number>; total: number; canUndo: boolean; }
