/**
 * Eligibility decisions and stable reason codes: the title matcher, the
 * reason registries and the evaluator. Technical Design section 9.
 * Steps 1-4 of the evaluation order must read no timestamps (9.2).
 */

/**
 * Compiles the validated title pattern once per run and returns a
 * TitleMatcher, { test(summary) -> boolean }, a bound-free regex test;
 * null when the pattern is disabled.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * section 9.1, 9.3.
 */
function compileTitleMatcher(settings) {
  throw new Error('Not implemented: Technical Design section 9.3');
}

/**
 * The EligibilityReason enum as data, verbatim and in order.
 * Technical Design section 4.5.
 */
const ELIGIBILITY_REASONS = Object.freeze([
  'ELIGIBLE_OUT_OF_OFFICE',
  'ELIGIBLE_TITLE_PATTERN',
  'DISABLED_GLOBALLY',
  'GENERATED_EVENT',
  'ALL_DAY_EVENT',
  'CANCELLED_EVENT',
  'MISSING_LOCATION',
  'DISABLED_BY_DIRECTIVE',
  'UNSUPPORTED_EVENT_TYPE',
  'SOURCE_TOO_LONG',
  'OUT_OF_OFFICE_DISABLED',
  'TITLE_PATTERN_DISABLED',
  'TITLE_PATTERN_NO_MATCH',
  'TITLE_TOO_LONG',
  'OUTSIDE_WINDOW',
  'CALENDAR_EVENT_INVALID',
  'EVENT_NOT_FOUND',
  'PARENT_NOT_FOUND',
  'EXECUTION_BUDGET_EXCEEDED',
  'UNEXPECTED_ERROR',
  'UNSUPPORTED_CALENDAR',
]);

/**
 * The planning-failure codes that double as eligibility reasons and
 * pass through the diagnostic synthesis.
 * Technical Design section 4.5, 17.1.
 */
const SYNTHESIS_REASONS = Object.freeze([
  'EXECUTION_BUDGET_EXCEEDED',
  'CALENDAR_EVENT_INVALID',
]);

function evaluateEligibility(event, directives, settings, window,
                             titleMatcher) {
  throw new Error('Not implemented: Technical Design section 9.2');
}
