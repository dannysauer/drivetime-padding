/**
 * Raw Calendar event to NormalizedEvent. `summary` stays raw for
 * eligibility; `displaySummary` carries the "Untitled event" fallback
 * for generated subjects.
 * Never converts timestamps into the script project timezone.
 * Technical Design section 8, 8.3. REQ-ELIG-012.
 */

/**
 * Converts a raw Calendar event into a NormalizedEvent. TOTAL: every
 * field degrades individually to its null/default form.
 * Never throws.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * section 8.1.
 */
function normalizeCalendarEvent(rawEvent) {
  throw new Error('Not implemented: Technical Design section 8');
}

/**
 * Flattens a raw generated-event resource into the ObservedGeneratedEvent
 * contract. Returns null when the id or ownership marker is
 * unrecoverable, and a KEYLESS event (key null) when only
 * parentEventId/role is.
 * Never throws. Must run before indexing or comparison.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * section 4.9, 8.1.
 */
function normalizeObservedGeneratedEvent(rawEvent) {
  throw new Error('Not implemented: Technical Design section 4.9');
}

/**
 * The ONE instant parser: every instant string the add-on reads goes
 * through it. Returns EPOCH MILLISECONDS, or null for missing,
 * non-string, or unparseable input.
 * Never throws.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * section 8.1.
 */
function parseInstantOrNull(iso) {
  throw new Error('Not implemented: Technical Design section 8.1');
}

/**
 * Returns true for a non-cancelled, non-all-day event whose start or end
 * instant (startMs, endMs) is null.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * section 8.1, 8.2.
 */
function hasUnreadableTimestamps(event) {
  throw new Error('Not implemented: Technical Design section 8.2');
}
