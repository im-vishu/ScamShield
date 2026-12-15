# ADR 0001 — Direct PostgreSQL access with node-postgres

Accepted by the owner on 2026-12-11 in Phase 4, Batch 5C-D. Batch 5C-E records the decision. Live dependency adoption and database implementation are pending.

## Decision and rationale

React frontend → Express API → TypeScript service layer → TypeScript repository interfaces → server-owned node-postgres pool → PostgreSQL 17.

ScamShield needs private account and session operations and optional sanitized scan history. Express can derive the caller’s identity and keep credentials on the server. The selected driver is `pg@8.23.1` at runtime with `@types/pg@8.23.1` for development. Reviewed SQL files will describe schema changes. This choice makes ownership predicates and transactions directly inspectable and gives the team responsibility for SQL correctness, row validation and migration safety.

The earlier Prisma 7.10.1 proposal added five direct pins and 137 package paths. Its audit reported three high findings along one chain, `prisma → @prisma/config → effect@3.20.0` (GHSA-7589-6fvf-x4pw). The reviewed CLI still selected that version after an upstream fix was merged. Two migration-engine checksum requests returned HTTP 403, leaving binary verification incomplete. Batch 5B.1-RB restored the previous dependency baseline. These findings describe the reviewed release.

Direct pg adds two pins and 14 package paths and avoids a separate Prisma migration engine. Drizzle or another migration framework would require a new dependency and tooling review. The approved design excludes Prisma, Drizzle, pg-native, tsx, additional migration frameworks and dependency overrides. Infrastructure work stays deferred while image security remains unresolved.

## Verified compatibility and its limits

Batch 5C-B preserved all existing dependency artifacts and verified archive SHA-512 integrity and npm registry signatures for the 14 additions. In 5C-C, offline installation in an isolated workspace added 367 packages with strict peers and engines and lifecycle scripts disabled. At review time the complete candidate audit reported zero known vulnerabilities across 410 dependencies. Publisher build provenance remains unverified. The owner accepted this limitation for the architecture decision only. A new advisory, artifact mismatch or unexplained dependency change blocks installation pending review.

The isolated fixture compiled with strict TypeScript 5.9.3 and NodeNext resolution. Node.js 22.23.1 imported the driver as ESM, constructed a pool and closed it with zero connections. Connectivity, authentication, SQL execution, transactions and cancellation still require database tests. The 56 application regression passes belong to the earlier rollback verification. The live dependency tree still uses the pre-database baseline.

## Services, repositories and transactions

- Services derive ownership from the authenticated server session, enforce consent and choose the transaction boundary. The browser cannot establish ownership by submitting an owner ID.
- Give each repository a narrow, strictly typed interface. Bind every untrusted SQL value as a parameter. Choose dynamic identifiers such as sort columns from a fixed server allowlist. Include the authenticated owner in the predicate for every private read, change and deletion.
- Select explicit columns. TypeScript describes expected rows at compile time. Validate important results with Zod at runtime, particularly identity, authorization and consent fields. Use foreign keys, uniqueness, required fields and checks to enforce data integrity in the database.
- Use one checked-out client from begin through commit. Roll back on failure, guarantee release on every exit path and discard clients with uncertain transaction state.
- Keep the existing Express HTTP protections. Translate database failures centrally into safe public responses with server-generated request IDs. Allowlist structured operational fields. Exclude SQL parameters, arbitrary driver errors, credentials, connection URLs and request bodies.

Security depends on implementing these rules, restricting privileges and testing denied operations as well as successful ones.

## Pooling and readiness targets

One pool belongs to each server process. Cap waiting operations explicitly so queue growth is bounded even when every connection is occupied. These are starting targets for integration tests and capacity measurement.

- Maximum connections per pool are 4 in development and 2 in tests. Allow up to 8 waiting operations. Acquisition times out after 250 ms and idle connections after 10 seconds.
- Limit application statements to 2 seconds, lock waits to 500 ms and idle time in a transaction to 3 seconds.
- Limit readiness statements to 400 ms. Begin cancellation by 800 ms from probe start, within the existing 1,000 ms HTTP readiness deadline. Scope the shorter statement limit to readiness work.
- Preserve single-flight readiness. Hold the slot until the underlying work settles, including after an HTTP timeout. Verify cancellation and clean release or discard before allowing a new probe.
- During shutdown mark readiness unavailable, stop admitting work and budget 2 seconds for pool cleanup within the existing 10-second shutdown deadline.

Today `GET /health` reports application readiness and drain state. Future database tests must demonstrate 200 when ready, controlled 503 responses during exhaustion, outage, timeout or shutdown, recovery after failure, and bounded session counts during repeated probes.

## Reviewed SQL migrations

Use fixed-width numbered SQL files in deterministic order. Give each migration a SHA-256 checksum and record applied migrations in a protected history ledger. On a dedicated connection, verify the database identity marker, database name and actual migration role. Acquire a PostgreSQL advisory lock with a bounded wait before inspecting or updating the ledger. Abort on duplicate numbers, gaps in applied history, changed checksums or missing applied files.

Where PostgreSQL supports it, apply each migration and its ledger entry in one transaction. Roll back both on failure. Release the lock and connection on exit. Applied migrations are immutable. Corrections get new numbers. Nontransactional operations require separate approval, backup, failure detection and an explicit recovery procedure.

## Cluster isolation and deployment

Planned local resources use separate rootless Podman clusters, named volumes and credentials.

- **Development** uses `scamshield-pg-dev`, volume `scamshield-pg-dev-data`, binding `127.0.0.1:5433`, database `scamshield_dev`, runtime role `ss_dev_app` and migration role `ss_dev_migrate`.
- **Tests** use `scamshield-pg-test`, volume `scamshield-pg-test-data`, binding `127.0.0.1:5434`, database `scamshield_test`, runtime role `ss_test_app` and migration role `ss_test_migrate`.

Validate the test endpoint before connecting. Before test writes or migrations, require matching database name, protected environment marker and actual role. Any missing or conflicting value must stop the operation. Runtime roles get only required application privileges. Reserve schema and ledger writes for migration roles. Keep deployment credentials separate, verify transport security for the deployment topology and budget total connections across all server processes.

Both reviewed PostgreSQL 17.12 Debian images (Trixie and Bookworm) remain blocked. No image digest is approved for deployment. Image selection, operational Podman preflight, live dependency adoption, provisioning and implementation each require separate approval. Preserve the ₹0 paid-usage cap.

## Privacy and disaster recovery

Never persist original suspicious messages or raw AI output. Never log passwords, OTPs, UPI PINs or sensitive identifiers. History defaults off. Recheck explicit consent before saving a completed assessment. Store only the approved sanitized fields. Exclude expired records at 30 days and delete active records immediately on user deletion.

Keep encrypted, access-restricted backups for seven days. During disaster recovery discard optional history, reset consent off and invalidate restored sessions and recovery tokens. Reconcile account deletions, credential changes and session revocations before reopening service. The authoritative reconciliation mechanism needs separate architecture approval. Backup, restore and reconciliation remain untested.

## Testing and maintenance

For each private operation, test correct results and denial to another owner using synthetic records in the verified test cluster. Cover wrong-target rejection before writes, role restrictions, parameter binding, row validation, constraints, transaction commit and rollback, and connection release after errors. Test migration ordering, checksum drift, concurrent runners and failure rollback. Measure queue bounds, cancellation, database recovery and pool shutdown. Check serialized logs and public errors for synthetic secrets.

Maintainers review SQL and migrations alongside the calling service, monitor dependency and image advisories, refresh security evidence before adoption, rehearse restores and measure pool limits before deployment. Reopen this decision if driver support ends, a vulnerability cannot be remediated, deployment cannot enforce the required isolation or privileges, or migration maintenance exceeds the team’s ability to review and test it.
