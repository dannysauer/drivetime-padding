/**
 * Install, inspect, deduplicate, and repair triggers.
 * BLOCKED ON PROTOTYPE SPIKE 1: see docs/open-questions.md before
 * implementing against this file.
 * Daily-hour time-zone conversion: Technical Design section 19.2.
 */

/**
 * Trigger repair for the two STANDING triggers only (calendar + daily).
 * Returns a TriggerHealth report.
 * Calendar time zone unusable: never throws, never installs at a guessed
 * hour.
 * Contract: docs/technical-design/interfaces.md.
 * Rules: Technical Design section 19.3.
 */
function ensureTriggers(now) {
  throw new Error('Not implemented: blocked on Prototype Spike 1');
}

/**
 * The UTC hour of the NEXT instant strictly after `now` at which the
 * wall clock in userTimeZone reads desiredLocalHour:00. Private helper
 * called only by ensureTriggers.
 * Contract: docs/technical-design/interfaces.md.
 * Rules: Technical Design section 19.2, 19.3.
 */
function dailyHourUtc_(userTimeZone, desiredLocalHour, now) {
  throw new Error('Not implemented: Technical Design section 19.2');
}

/**
 * Card action behind "Remove all generated events and disable automation".
 * Bounded work only: under the user lock it replaces the settings document
 * with the disabled tombstone (REQ-PRIV-006), removes the reconciliation
 * triggers, initializes the removal progress record and heartbeat, and
 * enqueues runRemovalCleanup. Returns an ActionResponse.
 * The unbounded scan-and-delete must NOT run here.
 * Contract: docs/technical-design/interfaces.md.
 * Rules: Technical Design section 19.4.
 */
function removeAutomation() {
  throw new Error('Not implemented: Technical Design section 19.4');
}

/**
 * One-off trigger handler behind remove-all cleanup. Runs a budget-bounded
 * pass that pages and deletes generated events, folds its counts into
 * dtp.removalProgress, and re-enqueues itself for up to MAX_REMOVAL_PASSES
 * working passes. Returns the CleanupProgress.
 * NEVER writes the settings document.
 * Contract: docs/technical-design/interfaces.md.
 * Rules: Technical Design section 19.4.
 */
function runRemovalCleanup(e) {
  throw new Error('Not implemented: Technical Design section 19.4');
}

/**
 * One-off trigger handler behind the "Synchronize now" card action. Deletes
 * EVERY pending trigger for this handler, then runs the shared engine with
 * reason 'manual' (REQ-RECON-011) and returns its ReconciliationResult.
 * Contract: docs/technical-design/interfaces.md.
 * Rules: Technical Design section 19.5.
 */
function runManualReconciliation(e) {
  throw new Error('Not implemented: Technical Design section 19.5');
}

/**
 * One-off trigger handler behind partial-run continuations. Deletes every
 * pending trigger for this handler, then runs the shared engine and
 * returns its ReconciliationResult.
 * The counter increment lives in the ENGINE, never in this handler.
 * Contract: docs/technical-design/interfaces.md.
 * Rules: Technical Design section 19.6.
 */
function runContinuationReconciliation(e) {
  throw new Error('Not implemented: Technical Design section 19.6');
}
