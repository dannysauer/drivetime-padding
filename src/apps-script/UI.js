/**
 * CardService cards and action responses only. No business logic.
 * Manual synchronization must not run reconciliation inline: enqueue and
 * return.
 * Technical Design section 3.1, Architecture section 5.2.
 */

/**
 * Home card. Renders the stored last-run record, the trigger health
 * report and the loaded settings, never the engine's return value.
 * Rules: Architecture section 15.5 (every line the card renders);
 * Technical Design section 19.3, 20.2.
 */
function buildHomeCard() {
  throw new Error('Not implemented: Architecture section 5.2');
}

/**
 * Current-event diagnostic card. Checks e.calendar.calendarId against the
 * RESOLVED primary-calendar id (a Spike 2 scope input, the
 * oauth-scope-strategy ADR) before any engine run, then renders a scoped
 * dry run's result exhaustively over the statuses it can return.
 * A blank card is never acceptable.
 * Rules: Technical Design section 17.1, 17.6, 20.3.
 */
function buildEventCard(e) {
  throw new Error('Not implemented: Technical Design section 20.3');
}

/**
 * "Synchronize now" action handler. Enqueues a one-off trigger invoking
 * runManualReconciliation and returns "Synchronization started" within the
 * callback budget.
 * Does not stack: one pending run covers any number of clicks.
 * Contract: docs/technical-design/interfaces.md.
 * Rules: Technical Design section 19.5.
 */
function onSynchronizeNow(e) {
  throw new Error('Not implemented: Technical Design section 19.5');
}
