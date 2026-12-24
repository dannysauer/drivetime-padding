/**
 * Description directive grammar and parsing. Technical Design section 6.
 */

/**
 * Parses the directive grammar over the plain text of a Calendar
 * description and returns ParsedDirectives. Malformed directives are
 * ignored and quoted in warnings.
 * Never throws.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * section 6.1, 6.2, 6.4.
 */
function parseDirectives(description) {
  throw new Error('Not implemented: Technical Design section 6');
}

/**
 * Private helper of parseDirectives: returns the plain text of a
 * Calendar description, which may be HTML or null.
 * Never throws.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * section 2, 6.
 */
function descriptionToText_(description) {
  throw new Error('Not implemented: Technical Design section 6');
}
