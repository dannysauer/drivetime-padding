/**
 * Trigger and command entrypoints only.
 * Function names here are part of the deployed contract: the manifest and
 * installed triggers reference them.
 * Technical Design section 3.1.
 */

function onPrimaryCalendarChanged() {
  const now = new Date();  // the handler is the clock boundary
  return runReconciliation({ reason: 'calendar-trigger', now });
}

function runScheduledReconciliation() {
  const now = new Date();  // the handler is the clock boundary
  const result = runReconciliation({ reason: 'daily-trigger', now });
  if (result.status === 'skipped') {
    // Another execution holds the user lock: the daily run and its
    // trigger repair both wait for tomorrow. Technical Design section 19.2.
    return result;
  }
  // The AUTOMATIC trigger-repair path: runs ensureTriggers after the
  // reconciliation and logs a throw or an unhealthy, non-contended report.
  // A repair failure never costs the reconciliation.
  // Technical Design section 19.3 (REQ-TRIGGER-007).
  try {
    const health = ensureTriggers(now);
    if (!health.healthy && !health.contended) {
      logWarning(ERROR_CODES.TRIGGER_REPAIR_FAILED, health);
    }
  } catch (repairError) {
    logWarning(ERROR_CODES.TRIGGER_REPAIR_FAILED, repairError);
  }
  return result;
}
