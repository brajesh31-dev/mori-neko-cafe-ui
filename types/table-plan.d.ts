/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read actual native controls and rendered DOM to build this snapshot.
 * All cafe operations are fictional local models, not orders, reservations or food guidance.
 */
export type TableName = 'Window' | 'Corner' | 'Mint booth' | 'Long table';
export interface TableAssignmentObservation { table: TableName; party: string; size: number; }
/** Fictional local seating model; open seats exclude all seats of assigned tables. */
export interface TablePlanDomState { partyName: string; partySize: number; occupiedSeats: number; openSeats: number; assignments: TableAssignmentObservation[]; canUndoRelease: boolean; }
