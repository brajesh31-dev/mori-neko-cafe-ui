/** Type-only shape for consumer-collected DOM observations of the existing IIFE.
 * The runtime does not export these types, functions, or custom events.
 * Hosts can read actual native controls and rendered DOM to build this snapshot.
 * All cafe operations are fictional local models, not orders, reservations or food guidance.
 */
export type VisitTimerState = 'READY' | 'RUNNING' | 'PAUSED' | 'COMPLETE';
/** Local timer observation; remaining text is mm:ss and progress is normalized 0–1. */
export interface VisitCardDomState { durationSeconds: number; clockText: string; state: VisitTimerState; progress: number; running: boolean; }
