/**
 * Last-run persistence and user diagnostics. Technical Design section 20.
 *
 * Stores counts and opaque identifiers only. No addresses, titles, or
 * descriptions (the route-data-minimization ADR).
 */

/**
 * Persists the compact last-run record from a ReconciliationResult:
 * status, timestamps, reason, correlationId, the summary and applied
 * counts, errorCounts, errors, and the continuation disposition.
 * Stores zero counts when result.summary or result.applied is null;
 * never dereferences a null result.applied.
 * diagnostics.continuation is COALESCED TO NULL when absent.
 * Contract: docs/technical-design/interfaces.md (saveRunStatusGuarded).
 * Rules: Technical Design section 20.2 (REQ-OBS-002, REQ-OBS-004).
 */
function saveRunStatus(result) {
  throw new Error('Not implemented: Technical Design section 20.2');
}

function loadRunStatus() {
  throw new Error('Not implemented: Technical Design section 20.2');
}

/**
 * Reserve half of the hourly diagnostic route allowance
 * (DIAGNOSTIC_ROUTE_CALLS_PER_HOUR; hour-bucketed counter under
 * DIAGNOSTIC_SPEND_KEY): writes the whole remaining allowance as used,
 * before any broker call, and returns the grant.
 * FAILS CLOSED: any Properties error -- read or write -- returns 0.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 20.3, 18.2.
 */
function reserveDiagnosticAllowance(now) {
  throw new Error('Not implemented: Technical Design section 20.3');
}

/**
 * Refund half: returns the unspent remainder of the reservation to the
 * hour bucket. Called from the engine's finally, which catches and logs
 * a throw here (DIAGNOSTIC_SPEND_RECORD_FAILED).
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 20.3.
 */
function refundDiagnosticAllowance(unspentCount, now) {
  throw new Error('Not implemented: Technical Design section 20.3');
}

/**
 * Shrink high-water mark (OBSERVE_HIGH_WATER_KEY): the furthest
 * observeEnd ever used. The load returns null only for a positively
 * absent or malformed mark.
 * A Properties READ FAILURE throws -- never null.
 * User Properties, engine policy -- NOT in CalendarRepository.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 7.6.
 */
function loadHighWater() {
  throw new Error('Not implemented: Technical Design section 7.6');
}

function saveHighWater(observeEnd) {
  throw new Error('Not implemented: Technical Design section 7.6');
}

/**
 * Sweep watermark (SWEEP_COMPLETED_AT_KEY): the injected `now` of the
 * last sweep whose listing and window scan both completed. Written by
 * the engine only after applyDiff confirms deletedAll(sweep.events).
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 15.2.8.
 */
function loadSweepWatermark() {
  throw new Error('Not implemented: Technical Design section 15.2.8');
}

function saveSweepWatermark(now) {
  throw new Error('Not implemented: Technical Design section 15.2.8');
}

/**
 * Storage primitives for the window-scan cursor
 * (WINDOW_SCAN_CURSOR_KEY): { pageToken, observeStart, observeEnd,
 * pivot, holds }. The three instants are saved as ISO strings and
 * loaded as Dates; pageToken is opaque and never read here.
 * The load NEVER THROWS: an absent, malformed, or unreadable cursor
 * returns null (AC-RECOVERY-017).
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 7.2.1.
 */
function loadWindowScanCursor() {
  throw new Error('Not implemented: Technical Design section 7.2.1');
}

function saveWindowScanCursor(cursor) {
  throw new Error('Not implemented: Technical Design section 7.2.1');
}

function clearWindowScanCursor() {
  throw new Error('Not implemented: Technical Design section 7.2.1');
}

/**
 * Installed daily trigger record (DAILY_TRIGGER_KEY): { utcHour,
 * triggerUid }, written by ensureTriggers and read by trigger repair.
 * The load never throws: an absent or malformed record returns null.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 19.2, 19.3.
 */
function loadDailyTriggerRecord() {
  throw new Error('Not implemented: Technical Design section 19.3');
}

function saveDailyTriggerRecord(record) {
  throw new Error('Not implemented: Technical Design section 19.3');
}

/**
 * Console/log-only diagnostic for failures that occur after a run's
 * result is built. `detail` is an Error, an AppErrorRecord, or a
 * TriggerHealth report; the line carries its [code], message, and
 * retryability (REQ-TRIGGER-007).
 * NEVER throws: still logs the code when the detail cannot be described.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 18.2.
 */
function logWarning(code, detail) {
  try {
    console.warn(code + ': ' + describeWarningDetail_(detail));
  } catch (describeError) {
    console.warn(code);  // detail could not be described; the code still logs
  }
}

/**
 * One-line description of a logWarning detail: the record's code or
 * name, message, both 18.1 flags, serialized `details`, a TriggerHealth
 * report's own state fields, and an Error's stack.
 * Error's own properties are non-enumerable, so name, message, and
 * stack are read explicitly rather than serialized.
 * Contract: logWarning in docs/technical-design/interfaces.md. Rules:
 * Technical Design section 8.2, 18.1.
 */
function describeWarningDetail_(detail) {
  if (!detail || typeof detail !== 'object') {
    return String(detail);
  }
  const record = detail.error && typeof detail.error === 'object'
    ? detail.error
    : detail;
  const parts = [];
  if (record.code) parts.push('[' + record.code + ']');
  if (record.name && !record.code) parts.push(record.name);
  if (record.message) parts.push(record.message);
  if (typeof record.retryable === 'boolean') {
    parts.push('(retryable: ' + record.retryable + ')');
  }
  if (typeof record.continuable === 'boolean') {
    parts.push('(continuable: ' + record.continuable + ')');
  }
  if (record.details && typeof record.details === 'object') {
    parts.push('details=' + safeJson_(record.details));  // 18.1: details bag
  }
  if (record !== detail) {
    const state = {};
    Object.keys(detail).forEach(function (key) {
      if (key !== 'error') state[key] = detail[key];
    });
    parts.push(safeJson_(state));
  } else if (parts.length === 0) {
    parts.push(safeJson_(detail));
  }
  let text = parts.join(' ');
  if (record.stack) text += '\n' + record.stack;
  return text;
}

function safeJson_(value) {
  try {
    return JSON.stringify(value);
  } catch (serializeError) {
    return String(value);  // cyclic graph, BigInt, throwing toJSON
  }
}

/**
 * Suppressed-role lookup rotation entries
 * (SUPPRESSED_LOOKUP_RESUME_KEY): an array of [point, origin] pairs,
 * most recent first, at most SUPPRESSED_LOOKUP_RESUME_MAX; [] when none
 * is stored or the stored value is malformed. The save truncates to
 * the cap, oldest dropped; [] clears.
 * Never saved on a dry run.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 15.2.10.
 */
function loadSuppressedLookupResume() {
  throw new Error('Not implemented: Technical Design section 15.2.10');
}

function saveSuppressedLookupResume(resumePoints) {
  throw new Error('Not implemented: Technical Design section 15.2.10');
}

/**
 * Overlong-lookup clean list (OVERLONG_LOOKUP_CLEAN_KEY): [parentId,
 * etag] pairs, most recent first, at most
 * OVERLONG_LOOKUP_CLEAN_MAX_ENTRIES; [] when none is stored, the stored
 * value is malformed, or the read throws. The save truncates to the
 * cap, oldest dropped.
 * Never saved on a dry run.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 15.2.6.
 */
function loadOverlongLookupClean() {
  throw new Error('Not implemented: Technical Design section 15.2.6');
}

function saveOverlongLookupClean(entries) {
  throw new Error('Not implemented: Technical Design section 15.2.6');
}
