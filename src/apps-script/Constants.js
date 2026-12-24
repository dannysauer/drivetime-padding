/**
 * Shared constants. Values here are decided, not placeholders.
 *
 * Reasoning: the window-boundaries ADR (MAX_TRAVEL_MINUTES), the
 * route-plan-cache ADR (route cache and quantization), Technical Design
 * section 12.3.
 */

// Settings bounds. Technical Design section 5.3.
const MIN_WINDOW_DAYS = 7;
const MAX_WINDOW_DAYS = 180;
const MAX_BUFFER_MINUTES = 120;

// Caps of the title-pattern backtracking-safety check: pattern length,
// quantifiers, alternation bars, and the title length a pattern is
// matched against. Technical Design section 9.3.
const MAX_TITLE_PATTERN_LENGTH = 200;
const MAX_TITLE_PATTERN_QUANTIFIERS = 2;
const MAX_TITLE_PATTERN_ALTERNATIONS = 3;
const MAX_TITLE_PATTERN_SUBJECT_CHARS = 128;

// Maximum supported one-way travel, in minutes. The window-boundaries
// ADR, REQ-TIME-012.
const MAX_TRAVEL_MINUTES = 360;

// Longest timed source event that is planned, in minutes. The
// window-boundaries ADR, REQ-TIME-014.
const MAX_SOURCE_DURATION_MINUTES = 1440;

// Furthest a companion event can sit from its source, in either direction.
// Derived, not chosen. Technical Design section 7.2.
const COMPANION_SPAN_MINUTES = MAX_TRAVEL_MINUTES + MAX_BUFFER_MINUTES;
const RECONCILIATION_LOOKBACK_MINUTES = COMPANION_SPAN_MINUTES;

// How far the observation range extends past the planning range at each
// end. Technical Design section 7.2.
const OBSERVE_MARGIN_MINUTES =
  MAX_SOURCE_DURATION_MINUTES + COMPANION_SPAN_MINUTES;

// Route plan cache. The route-plan-cache ADR, Technical Design section 13.3.
const ROUTE_CACHE_MAX_AGE_HOURS = 24;
// The one travel mode (MVP): a route input hash input and the broker
// request's travelMode. Technical Design sections 13.3, 21.2.
const ROUTE_TRAVEL_MODE = 'DRIVE';
const ROUTE_GRANULARITY_SECONDS = 300;
// Route-input caps shared with the routing broker: the longest endpoint
// value, in UTF-16 code units, and the largest request body, in bytes.
// Technical Design sections 11.1, 21.3; cloud/routing-broker/README.md.
const MAX_ROUTE_ENDPOINT_VALUE_CHARS = 1000;
const MAX_ROUTE_REQUEST_BODY_BYTES = 16384;
// Ephemeral route tier TTL: CacheService's own maximum, six hours.
// Technical Design sections 11.1, 20.3.
const EPHEMERAL_ROUTE_CACHE_TTL_SECONDS = 21600;
// Negative route cache: how long a deterministic broker failure is
// remembered by route input hash, and the store's entry cap.
// Technical Design section 11.1.
const ROUTE_FAILURE_CACHE_TTL_HOURS = 24;
const ROUTE_FAILURE_CACHE_MAX_ENTRIES = 150;
const MAX_ROUTE_CALLS_PER_RUN = 60;
const MAX_CONSECUTIVE_CONTINUATIONS = 10;
// Drain-gate bound: the most times in a row an undrained chain slice is
// held for the next resumed run. Technical Design section 7.2.1.
const MAX_SLICE_HOLDS = 3;
// Suppressed-role rotation: the most per-population resume entries
// stored, the oldest dropped first. Technical Design section 15.2.10.
const SUPPRESSED_LOOKUP_RESUME_MAX = 32;
// Overlong-source lookup memory: the most [parentId, etag] pairs stored,
// the oldest dropped first. Technical Design section 15.2.6.
const OVERLONG_LOOKUP_CLEAN_MAX_ENTRIES = 80;
const DIAGNOSTIC_ROUTE_CALLS_PER_HOUR = 20;

// The daily maintenance hour in the user's Calendar time zone
// (REQ-TIME-013). Technical Design section 19.2.
const DAILY_LOCAL_HOUR = 3;

// Delay of the one-off trigger a manual sync enqueues. Technical Design
// section 19.5.
const MANUAL_RUN_DELAY_MS = 1000;
// User-lock wait that serializes the manual enqueue's
// pending-check-and-create. Technical Design section 19.5.
const MANUAL_ENQUEUE_LOCK_MS = 2000;

// Delay of the continuation a partial run schedules. Technical Design
// sections 19.6, 23.4.
const CONTINUATION_DELAY_MS = 5 * 60000;

// Conservative execution threshold the budget guards measure against,
// below the platform's 6-minute hard kill. Technical Design section 23.1.
const EXECUTION_BUDGET_MS = 4.5 * 60000;
// Assumed worst case of one broker attempt; sets the routing client's
// attempt deadline. Technical Design section 11.2.
const BROKER_ATTEMPT_ALLOWANCE_MS = 60000;
// How long after its start an event-card run may still start a broker
// attempt. Technical Design sections 11.2, 20.3.
const DIAGNOSTIC_ATTEMPT_WINDOW_MS = 10000;
// Fraction of EXECUTION_BUDGET_MS at which the bulk listings (window and
// shrink) stop. Technical Design section 23.1.
const READ_BUDGET_FRACTION = 0.5;
// Fraction of EXECUTION_BUDGET_MS at which planning stops starting new
// sources. Technical Design section 23.1.
const PLANNING_BUDGET_FRACTION = 0.75;
// Fraction of EXECUTION_BUDGET_MS at which the absence-evidence passes
// (restoration lookups, orphan point reads, daily sweep, suppressed-role
// lookups) stop. Technical Design section 23.1.
const EVIDENCE_BUDGET_FRACTION = 0.9;

// Caps on the remove-all cleanup worker: working passes, and
// lock-contention retries bounded separately. Technical Design
// section 19.4.
const MAX_REMOVAL_PASSES = 20;
const MAX_REMOVAL_CONTENTION_RETRIES = 10;
// Liveness threshold for the cleanup status card: how old the freshest
// liveness stamp of a `running` record with no pending worker trigger
// must be before it is failed. Technical Design section 19.4.
const REMOVAL_STALE_AFTER_MS = 10 * 60000;

// How far the daily orphan sweep's anchor band reaches behind planStart,
// together with MAX_SOURCE_DURATION. Technical Design section 15.2.8.
const SWEEP_DISCOVERY_SLACK_MINUTES = 2880;
// updatedMin lookback for the sweep's listing: the discovery slack plus
// one daily cycle. Technical Design section 15.2.8.
const SWEEP_UPDATED_LOOKBACK_MINUTES = SWEEP_DISCOVERY_SLACK_MINUTES + 1440;

// Storage keys.
const SETTINGS_KEY = 'dtp.settings';
const LAST_RUN_KEY = 'dtp.lastRun';
// NOTE: manual-run pendingness is derived from ScriptApp.getProjectTriggers()
// rather than stored. Technical Design section 19.5.
// Furthest observeEnd ever used. Drives cleanup when windowDays shrinks.
// Technical Design section 7.6.
const OBSERVE_HIGH_WATER_KEY = 'dtp.observeHighWater';
// Consecutive-continuation counter. Incremented by the engine, under the
// user lock, never by a handler. Technical Design section 19.6.
const CONTINUATION_COUNT_KEY = 'dtp.continuationCount';
// Hour-bucketed diagnostic broker spend: { bucket, used }. Read and
// written under the user lock. Technical Design section 20.3.
const DIAGNOSTIC_SPEND_KEY = 'dtp.diagnosticRouteSpend';
// Remove-all cleanup progress record; feeds the home card's status
// surface. Written only under the user lock.
// Technical Design section 19.4.
const REMOVAL_PROGRESS_KEY = 'dtp.removalProgress';
// Lockless side channel { at, contentionRetries }: the cleanup worker's
// liveness stamp and contention-retry count. Technical Design
// section 19.4.
const REMOVAL_HEARTBEAT_KEY = 'dtp.removalHeartbeat';
// Timestamp of the last completed daily orphan sweep (the sweep
// watermark). Technical Design section 15.2.8.
const SWEEP_COMPLETED_AT_KEY = 'dtp.sweepCompletedAt';
// Resumable window-scan cursor: { pageToken, observeStart, observeEnd,
// pivot, holds }. Never written on a dry run.
// Technical Design section 7.2.1.
const WINDOW_SCAN_CURSOR_KEY = 'dtp.windowScanCursor';
// Suppressed-role rotation entries: a JSON array of [point, origin]
// pairs, most recent first, at most SUPPRESSED_LOOKUP_RESUME_MAX.
// Technical Design section 15.2.10.
const SUPPRESSED_LOOKUP_RESUME_KEY = 'dtp.suppressedLookupResume';
// Overlong-lookup clean list: a JSON array of [parentId, etag] pairs,
// most recent first, at most OVERLONG_LOOKUP_CLEAN_MAX_ENTRIES. Never
// written on a dry run. Technical Design section 15.2.6.
const OVERLONG_LOOKUP_CLEAN_KEY = 'dtp.overlongLookupClean';
// Negative route cache, read and written only by the routing client.
// Holds hashes and codes only (the route-data-minimization ADR).
// Technical Design section 11.1.
const ROUTE_FAILURE_CACHE_KEY = 'dtp.routeFailureCache';
// Installed daily trigger record: { utcHour, triggerUid }.
// Technical Design sections 19.2, 19.3.
const DAILY_TRIGGER_KEY = 'dtp.dailyTrigger';
const CURRENT_SETTINGS_SCHEMA = 1;

// Generated-event metadata: the private property that is the
// deletion-safety boundary. The private-metadata ADR.
// Never identify a managed event by title.
const GENERATED_FLAG_KEY = 'dtp';
const GENERATED_FLAG_VALUE = '1';
