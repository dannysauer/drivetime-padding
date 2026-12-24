/**
 * Stable application error codes. Technical Design section 18.
 *
 * ROUTE_TOO_LONG and ROUTE_BUDGET_EXCEEDED are planning failures, not
 * ineligibility: they must preserve existing generated events.
 * CALENDAR_EVENT_INVALID has one meaning and ONE producer: the 8.2
 * unreadable-timestamp branch. No repository throws it (a rejected
 * write is CALENDAR_WRITE_FAILED).
 */

const ERROR_CODES = {
  INVALID_SETTINGS: 'INVALID_SETTINGS',
  MISSING_DEFAULT_ORIGIN: 'MISSING_DEFAULT_ORIGIN',
  INVALID_TITLE_PATTERN: 'INVALID_TITLE_PATTERN',

  CALENDAR_READ_FAILED: 'CALENDAR_READ_FAILED',
  CALENDAR_WRITE_FAILED: 'CALENDAR_WRITE_FAILED',
  CALENDAR_EVENT_INVALID: 'CALENDAR_EVENT_INVALID',
  // The re-read behind a conditional write found the dtp marker gone (the
  // private-metadata ADR). Technical Design section 16.5.1, 18.2.
  OWNERSHIP_LOST: 'OWNERSHIP_LOST',
  // A conditional write was rejected (412) but the re-read found the
  // marker intact. Technical Design section 16.5.1, 18.2.
  CONCURRENT_EDIT: 'CONCURRENT_EDIT',

  // Route-input failures, coded by endpoint role: the effective origin
  // or the event location. Technical Design section 11.1, 11.5.
  INVALID_ORIGIN: 'INVALID_ORIGIN',
  INVALID_DESTINATION: 'INVALID_DESTINATION',
  NO_ROUTE: 'NO_ROUTE',
  ROUTE_TOO_LONG: 'ROUTE_TOO_LONG',
  BROKER_AUTH_FAILED: 'BROKER_AUTH_FAILED',
  BROKER_RATE_LIMITED: 'BROKER_RATE_LIMITED',
  BROKER_UNAVAILABLE: 'BROKER_UNAVAILABLE',
  BROKER_PROTOCOL_ERROR: 'BROKER_PROTOCOL_ERROR',

  LOCK_CONTENTION: 'LOCK_CONTENTION',
  EXECUTION_BUDGET_EXCEEDED: 'EXECUTION_BUDGET_EXCEEDED',
  ROUTE_BUDGET_EXCEEDED: 'ROUTE_BUDGET_EXCEEDED',
  UNEXPECTED_ERROR: 'UNEXPECTED_ERROR',

  // Non-fatal warnings: surface in ReconciliationDiagnostics.warnings
  // (Technical Design section 4.11), never fail the run.
  WORKING_LOCATION_UNAVAILABLE: 'WORKING_LOCATION_UNAVAILABLE',
  // A directive named an unconfigured home/office origin; resolution
  // fell back to the default. Technical Design section 10.2, 18.2.
  DIRECTIVE_ORIGIN_UNCONFIGURED: 'DIRECTIVE_ORIGIN_UNCONFIGURED',
  // The diagnostic-allowance refund threw in the engine finally; logged,
  // never rethrown. Technical Design section 20.3, 18.2.
  DIAGNOSTIC_SPEND_RECORD_FAILED: 'DIAGNOSTIC_SPEND_RECORD_FAILED',
  // saveRunStatus threw; joins the returned result's warnings and is
  // logged, never rethrown. Technical Design section 18.2.
  STATUS_PERSIST_FAILED: 'STATUS_PERSIST_FAILED',
  // A guarded bookkeeping write (mark, watermark, rotation points, clean
  // list, counter reset, scan cursor) threw. Technical Design section 18.2.
  BOOKKEEPING_PERSIST_FAILED: 'BOOKKEEPING_PERSIST_FAILED',
  // enqueueContinuation's trigger creation threw. Technical Design
  // section 19.6, 18.2; REQ-TRIGGER-002.
  CONTINUATION_ENQUEUE_FAILED: 'CONTINUATION_ENQUEUE_FAILED',
  // The manual handler's skip-path re-enqueue threw; log-only.
  // Technical Design section 19.5, 18.2.
  MANUAL_ENQUEUE_FAILED: 'MANUAL_ENQUEUE_FAILED',
  // The daily handler's post-run trigger repair failed; log-only.
  // Technical Design section 19.2, 18.2; REQ-TRIGGER-007.
  TRIGGER_REPAIR_FAILED: 'TRIGGER_REPAIR_FAILED',
};

/**
 * The registry entry for a code: { message, retryable, continuable }.
 * The one place the per-code attributes live; defined for every key of
 * ERROR_CODES.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical
 * Design section 18.1, 18.2.
 */
function registryEntry(code) {
  throw new Error('Not implemented: Technical Design section 18.2');
}
