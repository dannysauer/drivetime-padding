/**
 * Canonical serialization and SHA-256 hashing.
 * Never takes the raw broker duration: the route duration is QUANTIZED.
 * Changing canonicalization invalidates every stored fingerprint and
 * forces a one-time rewrite of all generated events.
 * Technical Design section 14.
 */

function fingerprintSpec(input) {
  throw new Error('Not implemented: Technical Design section 14');
}

function canonicalJson_(value) {
  throw new Error('Not implemented: Technical Design section 14.2');
}
