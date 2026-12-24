/**
 * Broker HTTP request and response handling.
 * Not reached before implementation Phase 4 (Architecture section 25),
 * which deploys and authenticates the broker and implements this module.
 * Technical Design sections 11, 21.7.
 */

/**
 * Resolves one route's duration for a role, consulting the cache tiers
 * before the broker. Returns a RouteResult with the cache triplet and
 * its provenance (source 'durable' | 'ephemeral' | 'broker'); throws an
 * application error carrying a registry code on a routing failure.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * sections 11.1, 11.2, 11.5.
 */
function getRouteDuration(from, to, requestContext) {
  throw new Error('Not implemented: broker authentication unresolved');
}

/**
 * Route cache key for two { type, value } RouteEndpoints in travel
 * order and a travel mode. Returns the hash string.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * section 13.3; the route-plan-cache ADR.
 */
function routeInputHash(fromEndpoint, toEndpoint, travelMode) {
  throw new Error('Not implemented: Technical Design section 13.3');
}

/**
 * Whether a cached route entry (the normalized RouteCacheEntry, or
 * null) may be reused for expectedHash at now. Returns a boolean.
 * Null metadata answers false; never throws on it.
 * Contract: docs/technical-design/interfaces.md. Rules: Technical Design
 * sections 11.3, 13.3.
 */
function cachedRouteIsUsable(metadata, expectedHash, now) {
  throw new Error('Not implemented: Technical Design section 13.3');
}
