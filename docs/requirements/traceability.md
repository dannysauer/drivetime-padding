# Requirements Traceability Matrix

This matrix links requirement groups to architecture components, technical-design areas, and acceptance scenarios, then lists individual requirements and design rules with the scenarios that exercise them. Nothing is verified yet: the scenarios describe the intended verification, and a requirement gains a *Verified by* line in [requirements.md](requirements.md) when a test or an evidence receipt naming its identifier exists.

| Requirement group | Primary architecture component | Technical design focus | Acceptance scenarios |
|---|---|---|---|
| Installation | Apps Script add-on, Marketplace | Manifest, trigger setup | AC-INSTALL-001, AC-INSTALL-002 |
| Configuration | Settings service | Settings schema and validation | AC-INSTALL-001, AC-ORIGIN-004, AC-CONFIG-009, AC-CONFIG-010 |
| Eligibility | Reconciliation engine | Normalizer and eligibility evaluator | AC-ELIG-001 through AC-ELIG-005 |
| Destination | Drivetime provider | Source-event mapping | AC-ELIG-002, AC-OOO-005 |
| Origin | Origin resolution | Provider context, working-location placement | AC-ORIGIN-001 through AC-ORIGIN-007 |
| Buffer/timing | Drivetime provider | Generated event calculations | AC-OOO-001, AC-DIRECTIVE-001 |
| Directives | Directive parser | EBNF and parser contract | AC-DIRECTIVE-001 through AC-DIRECTIVE-007 |
| Routing | Routing client and broker | Broker API and errors | AC-OOO-001, AC-RECOVERY-004, AC-SEC-001, AC-ROUTE-001, AC-ROUTE-002, AC-ROUTE-003, AC-ROUTE-004 |
| Generated events | Calendar repository | Calendar write mapping and metadata | AC-OOO-001 through AC-OOO-006 |
| Metadata/fingerprint | Reconciliation engine | Canonicalization and hashing | AC-OOO-002, AC-RECOVERY-002, AC-RECOVERY-003 |
| Recurrence | Calendar repository and engine | Instance expansion | AC-REC-001 through AC-REC-005 |
| Reconciliation | Reconciliation engine | Diff algorithm | AC-OOO-002, AC-RECOVERY-001 through AC-RECOVERY-005 |
| Triggers | Trigger manager | Install and repair contracts | AC-INSTALL-002, AC-CONFIG-011 |
| UI | CardService UI | Home, settings, diagnostics | AC-INSTALL-001 and all diagnostic outcomes |
| Error recovery | Engine and broker | Error taxonomy | AC-RECOVERY-004, AC-RECOVERY-005 |
| Security | Apps Script and broker | OAuth, auth, secrets | AC-SEC-001 |
| Privacy | Broker and documentation | Payload minimization, broker logging | AC-PRIV-001, AC-PRIV-002 |
| Dry run | Reconciliation engine | No-write execution | AC-DRYRUN-001 |
| Route caching | Routing client and provider | Route plan cache, quantization | AC-OOO-002, AC-CACHE-001 through AC-CACHE-004 |
| Window bounds | Reconciliation engine | Lookback derivation | AC-OOO-007, AC-REC-005 |
| Travel limits | Drivetime provider | Maximum supported travel | AC-OOO-008 |

## MVP verification gates

| Gate | Evidence required |
|---|---|
| Settings gate | Automated validation tests and first-run demonstration |
| Calendar gate | Test account demonstration of create/update/delete |
| Recurrence gate | Automated fixtures plus live moved/cancelled instance test |
| Recovery gate | Manual deletion, manual movement, and partial failure tests |
| Routing gate | Authenticated broker integration and normalized error tests |
| Privacy gate | Payload capture proving minimization and approved privacy text |
| Marketplace gate | OAuth verification requirements satisfied and tester install succeeds |
| Cost gate | Measured broker calls per reconciliation match the model in Technical Design §23.3 — two per eligible event per day, not per trigger firing |
| Spike gate | Prototype Spikes 1 and 2 reported before implementation begins |

## Requirements and design rules by scenario

Each row names a requirement or a technical-design rule and lists the acceptance scenarios that exercise it. The rule itself is stated once, in the requirement or the technical-design section the row names; this table restates nothing. A parenthetical only labels which rule of a section the row means, and "none yet" marks a rule no scenario exercises. Rows are ordered by requirement identifier, then by technical-design section.

| Requirement or rule | Scenarios |
|---|---|
| REQ-CONFIG-006a | AC-CONFIG-002, AC-CONFIG-003 |
| §5.5 / §10.2 / REQ-CONFIG-010 / REQ-CONFIG-011 (origin normalization) | AC-ORIGIN-007 |
| REQ-CONFIG-014a | AC-CONFIG-015 |
| REQ-CONFIG-018 / §5.4 / §5.5 (reset on invalid document) | AC-CONFIG-001, AC-CONFIG-013, AC-CONFIG-014 |
| REQ-CONFIG-015 / §9.3 (backtracking safety) | AC-CONFIG-007 |
| §5.5 / §7.6 / REQ-CONFIG-017 (`windowDays` required) | AC-CONFIG-010 |
| §5.5 / §9.3 / REQ-CONFIG-017 (merge) | AC-CONFIG-009, AC-CONFIG-010 |
| §6 / REQ-DIRECTIVE-002 (HTML descriptions) | AC-DIRECTIVE-004, AC-DIRECTIVE-006, AC-DIRECTIVE-007 |
| §6 / REQ-DIRECTIVE-008 (numeric entity range) | AC-DIRECTIVE-007 |
| Architecture §7 / §9.2 / REQ-ELIG-001 / REQ-ELIG-002 (eligibility flowchart) | AC-ELIG-007, AC-ELIG-009, AC-ELIG-010 |
| REQ-ELIG-001 | AC-ELIG-007 |
| §9.2 / REQ-ELIG-001 (OOO reason precedence) | AC-ELIG-007 |
| REQ-ELIG-002 | AC-ELIG-010 |
| REQ-ELIG-012 | AC-ELIG-008 |
| REQ-ERROR-001 / §11.5 (code-less 401/403) | AC-SEC-002 |
| REQ-GEN-001 | AC-OOO-012 |
| REQ-GEN-001 / REQ-GEN-013 / §22.4 (ended exception) | AC-OOO-013, AC-RECOVERY-001 |
| REQ-GEN-009a / REQ-GEN-014b | AC-RECOVERY-008 |
| REQ-GEN-014c | AC-RECOVERY-016 |
| §12.5 / §15.2.1 / REQ-GEN-014a (start/end instants) | AC-RECOVERY-040 |
| REQ-META-009 | AC-RECOVERY-002a |
| REQ-OBS-001 / §17.2 / §20.2 (run start instant) | AC-OBS-002 |
| REQ-OBS-004 / §17.2 / §21.1 (correlation ID) | AC-OBS-001, AC-PRIV-001 |
| §10.3 / §7.5 / REQ-ORIGIN-005 (all-day working locations) | AC-ORIGIN-006 |
| REQ-PERF-007 / §11.2 / §23.1 (broker attempt deadline) | AC-ROUTE-001 |
| REQ-PERF-009 | AC-OOO-002, AC-CACHE-001, AC-CACHE-013 |
| §4.7 / §12.1.1 / §15.2.2 / §16.1 / REQ-PERF-009 (cache triplet carrier) | AC-CACHE-012, AC-CACHE-020 |
| REQ-PERF-010 | AC-CACHE-003, AC-CACHE-017, AC-CACHE-018, AC-CACHE-015 |
| §11.1 / REQ-PERF-010 (negative route cache) | AC-CACHE-018, AC-RECOVERY-023 |
| REQ-PERF-011 | AC-CACHE-004 |
| REQ-PERF-012 | AC-CACHE-001 |
| REQ-PERF-013 | AC-CACHE-006, AC-RECOVERY-029, AC-RECOVERY-036 |
| REQ-PERF-013 / §23.4 / §18.2 / §4.11 (continuation causes, one statement) | AC-RECOVERY-036, AC-RECOVERY-029, AC-RECOVERY-032, AC-ROUTE-001, AC-RECOVERY-038 |
| REQ-PERF-014 | AC-CACHE-012, AC-CACHE-014 |
| REQ-PERF-015 | AC-CACHE-009 |
| REQ-PERF-016 | AC-CACHE-010 |
| §11.1 / REQ-PERF-016 (calculation-time clock) | AC-CACHE-020, AC-CACHE-010 |
| REQ-PERF-017 | AC-CACHE-011 |
| [route-data-minimization ADR](../adrs/2026-08-03-route-data-minimization.md) / §21.6 / §20.2 / REQ-PRIV-005 (broker logging) | AC-PRIV-001, AC-PRIV-002 |
| REQ-PRIV-006 | AC-CONFIG-004 |
| REQ-PRIV-006 (unconditional) | AC-CONFIG-004 |
| §19.4 / REQ-PRIV-006 / REQ-CONFIG-004 (duplicate remove-all) | AC-CONFIG-012 |
| REQ-RECON-009 (concluded records, §15.2.9) | AC-RECOVERY-015 |
| REQ-RECON-009 / §15.2.9 (anchor-past clause) | AC-OOO-013 |
| REQ-RECON-012 | AC-RECOVERY-010 |
| REQ-RECON-012 / §17.5 / §20.2 (one status rule) | AC-RECOVERY-009, AC-RECOVERY-019, AC-RECOVERY-026, AC-RECOVERY-031 |
| REQ-RECON-013 (evidence-keyed) | AC-RECOVERY-009 |
| REQ-RECON-014 | AC-ELIG-009 |
| REQ-RECON-015 | AC-RECOVERY-011 |
| REQ-RECON-015 / §15.2.6 (record exception) | AC-RECOVERY-011 |
| §15.2.6 / REQ-RECON-015 (lookup memory) | AC-RECOVERY-011, AC-RECOVERY-035 |
| REQ-RECON-016 | AC-RECOVERY-012 |
| §15.2.7 / REQ-RECON-016 (several matches) | AC-RECOVERY-034, AC-RECOVERY-037 |
| REQ-RECON-017 | AC-RECOVERY-015 |
| REQ-RECON-017 (displacement) | AC-RECOVERY-015 |
| REQ-RECON-017 (maximal band) | AC-RECOVERY-015 |
| REQ-RECON-017 (state-keyed) | AC-RECOVERY-015 |
| §5.3 / §5.4 / REQ-REL-007 (rollback across a schema bump) | AC-CONFIG-014 |
| REQ-ROUTE-011 | AC-ORIGIN-005 |
| REQ-SEC-002a | none yet (pending Spike 2) |
| §6.4 / REQ-TIME-009 / REQ-DIRECTIVE-008 (malformed directives) | AC-DIRECTIVE-003, AC-DIRECTIVE-005 |
| REQ-TIME-011 | AC-OOO-007 |
| REQ-TIME-012 | AC-OOO-008 |
| REQ-TIME-013 | AC-CONFIG-006 (realignment after a DST or time-zone change; `atHour` semantics themselves still pending Spike 1) |
| REQ-TIME-013 / §19.2 / §19.3 (schedule realignment) | AC-CONFIG-006 |
| REQ-TRIGGER-002 (chain carve-out) | AC-RECOVERY-017 |
| REQ-TRIGGER-002 / §13.3 / §23.4 (continuation scope) | AC-RECOVERY-036, AC-RECOVERY-029, AC-RECOVERY-032 |
| §19.3 / REQ-TRIGGER-005 / REQ-TRIGGER-007 (unusable time zone) | AC-CONFIG-011 |
| Architecture §15.5 / §20.2 / REQ-UI-006 / REQ-ERROR-006 (last-sync line) | AC-OBS-003 |
| REQ-UI-017 | none yet (subject to Spike 1) |
| §10.2 | none yet |
| §10.4 | none yet |
| §11.1 | AC-CACHE-010 |
| §11.1 / §11.5 / §21.3 (route-input caps) | AC-ROUTE-002 |
| §11.1 / §20.3 (ephemeral tier ownership, failure memo) | AC-CACHE-017, AC-CACHE-018, AC-RECOVERY-023 |
| §11.5 | AC-SEC-001, AC-RECOVERY-004 |
| §11.5 (reachable) | none yet |
| §11.5 (transient-first) | none yet |
| §11.5 / §18.2 (endpoint-role codes) | AC-ROUTE-002, AC-ROUTE-004 |
| §12.1.1 (companion resolution) | AC-CACHE-016 |
| §12.1.1 / §13.5 / §15.2 (same-anchor ranking) | AC-CACHE-016, AC-CACHE-022 |
| §12.1.2 / §17.4 / §20.3 (routing failures returned) | AC-ROUTE-003, AC-CACHE-004 |
| §12.5 (bounded) | AC-OOO-012 |
| §12.5 / §15.2 / §15.2.10 (zero total over an ended span) | AC-OOO-014 |
| §12.5 / §15.2.9 / §15.2.10 (ended rule) | AC-OOO-013 |
| §12.6 (provenance) | AC-ELIG-007, AC-ELIG-009 |
| §13.2 | AC-RECOVERY-015 |
| §13.2 / §15.2.2 (route-cache comparison) | AC-CACHE-021 |
| §13.3 / §11.1 / §12.1 (null cache entry) | AC-CACHE-019 |
| §13.5 / §4.9 / §8.1 (canonical duplicate selection) | AC-RECOVERY-034 |
| §15.2 | AC-CACHE-001 |
| §15.2 / §15.2.3 (incomplete-scan orphans) | AC-RECOVERY-006 |
| §15.2 / §15.2.7 / §15.2.9 (pinned-key duplicates) | AC-RECOVERY-037, AC-RECOVERY-034 |
| §15.2 / §15.2.9 (pinned freeze condition) | AC-OOO-013 |
| §15.2.10 (rotation) | AC-RECOVERY-022, AC-RECOVERY-033 |
| §15.2.10 (suppressed-role lookup) | AC-RECOVERY-017 |
| §15.2.10 / §23.4 (cycle bound) | AC-RECOVERY-022, AC-RECOVERY-033, AC-RECOVERY-039 |
| §15.2.3 (live-parent evaluation) | AC-RECOVERY-009, AC-RECOVERY-017 |
| §15.2.3 / interfaces `resolveUnmatchedCompanions` (ended role) | AC-RECOVERY-025, AC-OOO-014 |
| §15.2.5 / §15.2.7 (restoration classification) | AC-RECOVERY-012 |
| §15.2.7 (budget-aware) | AC-RECOVERY-013 |
| §15.2.7 (injected clock) | AC-RECOVERY-025, AC-RECOVERY-034 |
| §15.2.7 (record classification) | AC-RECOVERY-025 |
| §15.2.7 (scoped skip) | none yet |
| §15.2.7 (suppressed creates) | AC-RECOVERY-009 |
| §15.2.8 (bounded) | AC-RECOVERY-015 |
| §15.2.8 (guarded reads) | AC-RECOVERY-015 |
| §15.2.8 / §15.2.7 (sweep vs restoration) | AC-RECOVERY-024 |
| §15.2.8 / §7.6 (advancing truncation) | AC-RECOVERY-015 |
| §15.2.9 / §12.1.1 (freeze plumbing) | AC-RECOVERY-015 |
| §16.1 (spec-driven transparency) | AC-ELIG-007 |
| §16.1 / §16.5 / §15.2.1 (transparency on update) | AC-ELIG-011 |
| §16.5.1 (conditional writes) | AC-RECOVERY-019 |
| §16.5.1 / §18.2 / §23.4 (apply failures never continue) | AC-RECOVERY-026, AC-RECOVERY-032 |
| §17.1 | AC-CACHE-004 |
| §17.1 (budget diagnostic) | AC-RECOVERY-013 |
| §17.1 (disabled payload) | none yet |
| §17.1 (targeted read) | AC-CONFIG-005 |
| §17.1 (validated redirect) | none yet |
| §17.1 / §17.6 / interfaces (`buildUnresolvedEventDiagnostics`) | AC-RECOVERY-041 |
| §17.1 / §20.3 | AC-CACHE-004 |
| §17.2 | none yet |
| §17.2 (applied carrier) | AC-RECOVERY-010 |
| §17.2 / §20.2 (run reason carrier) | AC-RECOVERY-028 |
| §17.5 (deferred) | AC-RECOVERY-013 |
| §17.6 | AC-CONFIG-005 |
| §17.6 (buffer carrier) | none yet |
| §17.6 (destination carried) | none yet |
| §18.2 (`BOOKKEEPING_PERSIST_FAILED`) | none yet |
| §18.2 / §11.5 (registry flags) | AC-RECOVERY-029, AC-CACHE-006, AC-RECOVERY-036 |
| §19.4 | AC-CONFIG-004 |
| §19.4 (asynchronous) | AC-CONFIG-004 |
| §19.4 (liveness by freshness) | AC-CONFIG-004 |
| §19.4 (outstanding failures) | AC-CONFIG-004 |
| §19.4 (resumable) | AC-CONFIG-004 |
| §19.4 (tombstone first) | AC-CONFIG-004 |
| §19.5 | none yet |
| §19.5 (guarded re-enqueue) | none yet |
| §19.6 | AC-CACHE-006 |
| §19.6 (guarded enqueue) | none yet |
| §19.6 / Architecture §14.2 | AC-RECOVERY-018 |
| §20.2 (disabled persisted) | none yet |
| §20.2 (error counts) | AC-RECOVERY-027 |
| §20.2 (persisted continuation disposition) | AC-RECOVERY-018 |
| §20.3 | AC-CACHE-010 |
| §20.3 (calendar check) | none yet |
| §20.3 (reserve-then-refund) | AC-CACHE-004 |
| §21.4 / §12.3 | AC-CACHE-001 |
| §23.1 | AC-RECOVERY-013 |
| §23.1 (evidence tier) | AC-RECOVERY-009, AC-RECOVERY-017 |
| §23.1 (planning tier) | AC-RECOVERY-013 |
| §23.1 (read budget) | AC-RECOVERY-013, AC-RECOVERY-017 |
| §4.11 / §23.4 (coverage carriers) | AC-RECOVERY-038 |
| §4.11 / §23.4 (route-budget exhaustion) | AC-CACHE-006, AC-RECOVERY-029, AC-CACHE-018, AC-RECOVERY-036 |
| §5.3 | AC-ORIGIN-004 |
| §5.3 / §17.2 / interfaces (`buildFailureResult`, `validationErrors`) | AC-CONFIG-013, AC-ORIGIN-004 |
| §5.4 (guarded parse) | AC-CONFIG-001 |
| §5.4 (validated) | AC-CONFIG-001 |
| §7.2.1 (application-gated cursor) | AC-RECOVERY-017 |
| §7.2.1 (dead cursor replaced) | AC-RECOVERY-017 |
| §7.2.1 (deadline-aware) | AC-RECOVERY-013 |
| §7.2.1 (drain gate) | AC-RECOVERY-021, AC-RECOVERY-023, AC-RECOVERY-036 |
| §7.2.1 (resumable scan) | AC-RECOVERY-017 |
| §7.2.1 (segment partition) | AC-RECOVERY-017, AC-RECOVERY-020 |
| §7.2.1 / §17.2 (fetch failure is not truncation) | AC-RECOVERY-006, AC-RECOVERY-009, AC-RECOVERY-030 |
| §7.2.1 / §23.4 (final-slice drain gate) | AC-RECOVERY-021, AC-RECOVERY-036 |
| §7.3 | AC-RECOVERY-001 |
| §7.5 | AC-ORIGIN-003 |
| §7.6 | AC-CONFIG-002 |
| §7.6 (deadline-aware) | AC-CONFIG-002 |
| §7.6 (dry-run safe) | AC-DRYRUN-001 |
| §7.6 (high-water read failure) | AC-CONFIG-008 |
| §7.6 / §17.5 (`resolvedAll`) | AC-CONFIG-002, AC-RECOVERY-012 |
| §8.1 / §14.2 (per-event containment) | AC-RECOVERY-013 |
| Architecture §14.2 | AC-ORIGIN-001, AC-ORIGIN-002 |
| Architecture §14.2 (boundary) | AC-RECOVERY-014 |
| Architecture §14.2 (buffer init) | none yet |
| Architecture §14.2 (guarded boundary) | AC-RECOVERY-014 |
| Architecture §14.2 (guarded finally) | none yet |
| Architecture §14.2 (guarded gates) | AC-RECOVERY-014 |
| Architecture §14.5 (apply order) | AC-RECOVERY-026 |
| Architecture §5.5 / §14.4 / §17.3–§17.5 (defer to the technical design) | AC-RECOVERY-001, AC-RECOVERY-015, AC-OOO-013, AC-ROUTE-003 |
| AC-CACHE-001 | AC-CACHE-001, AC-CACHE-012 |
| No `workingLocation.fallbackToDefault` setting | AC-ORIGIN-003 |
| Planning order (TD §23.2) | AC-RECOVERY-017 |
| Remove-all cleanup contract (TD §19.4) | AC-CONFIG-004 |
| Working-location reads (TD §7.5) | AC-ORIGIN-001, AC-ORIGIN-002 |
