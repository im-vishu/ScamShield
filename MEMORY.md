# ScamShield Project Memory

## Last Updated

2026-12-10. Phase 4 Batch 4B and Batch 5A accepted. Batch 5B.1-R accepted. Batch 5B.1-RB restored the accepted dependency baseline. Database implementation remains blocked.

## Project Overview

ScamShield is an India-first message assessment tool for guests and account holders. The planned scanner accepts English, Hindi and Hinglish. The interface offers English and Hindi, with English as the default. Keep the paid budget at ₹0.

## Development Environment

Fedora 45 x86-64, glibc 2.44, Node 22.23.1, npm 10.9.8 and TypeScript 5.9.3. One private npm workspace contains client, server and shared packages.

## Source of Truth

Consult ScamShield_Master_Prompt_Updated.pdf, 20_Fixes_Launch_Checklist.pdf, the Stitch exports and design system, AGENTS.md, README.md and docs/routes.md. This derived handoff follows verified repository evidence and approved requirements.

## Architecture Decisions

React, Vite and locally compiled Tailwind preserve the light-first Stitch design. Both tiers can use the shared 2,500-grapheme limit without changing user input. Express separates application construction from startup. Injected readiness supports cancellation and bounds outstanding work. Node watches compiled TypeScript. PostgreSQL 17 with Prisma and rootless Podman is proposed for isolated development and test databases. Future scanning combines local rules with sanitized Gemini requests and an unavailable outcome.

## Completed Batches

Batch 1 established the workspace and guardrails. Batch 2A reviewed tooling and Unicode dependencies. Batch 2B delivered shared validation and tests. Batch 3A reviewed frontend dependencies. Batch 3B delivered the React foundation. Batch 4A reviewed backend dependencies. See Current Batch Status for 4B.

## Approved Dependencies

Manifests define direct pins and package-lock.json records resolution.

- Root uses `@eslint/js@10.0.1`, `@types/node@22.20.7`, `eslint@10.16.0`, `prettier@3.10.2`, `typescript@5.9.3`, `typescript-eslint@8.75.0`, `vitest@5.1.2`, `eslint-plugin-react-hooks@7.1.1`, `jsdom@31.0.1`.
- Server uses `express@5.3.0`, `helmet@8.3.0`, `express-rate-limit@8.7.5`, `zod@4.6.7`, `pino@10.4.0`, `@types/express@5.0.6`, `supertest@7.3.2`, `@types/supertest@7.2.1`.
- Client uses `@scamshield/shared@0.0.0`, `react@19.3.1`, `react-dom@19.3.1`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`, `vite@8.4.1`, `@vitejs/plugin-react@6.3.1`, `tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `@testing-library/react@16.3.3`, `@testing-library/dom@10.4.2`, `@testing-library/jest-dom@8.0.0`.
- Shared uses `unicode-segmenter@0.17.3`.

## Security Decisions

Use strict peers, verify origins, integrity, registry signatures, available provenance, licenses, lifecycle scripts, platforms and all advisory severities before installation. Stop for unresolved findings or version changes. Keep scripts disabled during approved installs. Specific previously rejected vulnerable pins require original review evidence.

The API uses generated UUIDs, allowlisted logs, controlled errors, restrictive headers, loopback binding, direct socket identity and a single-process rate limit. A 102,400-byte uncompressed UTF-8 JSON limit is independent of grapheme count. Health reports local application readiness. See README.md for HTTP deadlines and F01–F20.

Never persist original messages, secrets or identifying evidence. Planned history requires explicit consent, completed assessments and 30-day expiry. Delete active records immediately on user request. Planned accounts use hashed opaque session tokens, revocation and CSRF protection. Retain encrypted backups for seven days and discard history on recovery. Verify account deletion and revocation safeguards before deployment.

## Verification Baseline

2026-12-10: 17 shared, six client and 33 server tests passed. During the interruption a client npm invocation recorded exit 1 without a captured diagnostic. The unchanged rerun passed. Offline dependency listing, strict type checking, lint and all three builds passed. The official npm lockfile audit reported zero findings at every severity. All 24 original reference checks passed. The accepted client/shared content hash including builds matched. Lockfile SHA-256 remained `20790a98e96f3537aaac06d4e780a0ca0a1c19a1367c62c4d9de3ec902e252f0`.

Compiled loopback checks verified unhealthy and draining 503s, deadline cancellation and recovery to 200, security headers and configured transport timeouts. Port contention exited 1 with a controlled diagnostic. Graceful and forced SIGTERM exited 0 in 0.03 and 10.02 seconds respectively. New connections were refused and verification processes exited. Synthetic privacy markers, limiter isolation/reset and forwarded-header handling passed server tests. Earlier Batch 3B reported Firefox checks at 390, 768 and 1440 pixels.

## Known Limitations and Technical Debt

No initial Git commit. Full Sigstore certificate-chain verification, license attribution, browser Unicode parity, WCAG 2.2 AA, production TLS/proxy configuration, distributed rate limiting and production capacity remain open. Database readiness, restore drills, Gemini, scanner, authentication, account deletion and history are future work.

## Batch 5B.1 checkpoint before remediation

Batch 4B completed on 2026-12-10. Batch 5A accepted PostgreSQL 17.12 Trixie linux/amd64 and Prisma 7.10.1 for evaluation. Batch 5B.1 resolved five server pins for review only. Proposed lockfile SHA-256 is `a43388276294016405741158caae0c3523396ddd3960dabeaa5c569bc735179a`. There are 137 added paths, no removed paths and no changes to existing artifact versions, origins or integrity. All 356 physically present pre-existing registry package manifests matched their previous versions and none of the 137 added package paths were installed. npm also rewrote node_modules/.package-lock.json during lockfile-only resolution. The installed-directory byte inventory therefore changed. This unexpected metadata side effect remains untouched pending owner review. The protected project content and 24 references verified unchanged.

The all-severity audit exited 1 with three high findings along one chain: prisma 7.10.1 → @prisma/config 7.10.1 → effect 3.20.0 (GHSA-7589-6fvf-x4pw). Review stopped. Archive and signature review of the proposed tree is incomplete. The amd64 image digest and both attestation subjects matched. The complete Debian advisory classification remains unverified. Both proposed schema-engine checksum requests returned HTTP 403. Rootless operational readiness and name availability remain unverified. No installation, engine execution, Podman repair or database implementation occurred. The 56-test baseline is historical.

## Current Batch Status

Batch 5B.1-R completed read-only. Prisma merged its Effect fix into v7, but the reviewed stable 7.10.1 CLI still pins the affected dependency chain. The owner rejected the PostgreSQL 17.12 Trixie amd64 candidate because its glibc and OpenSSL packages predate Debian security fixes.

Batch 5B.1-RB restored the original server manifest and root lockfile from verified private copies. The hidden npm lockfile was reconstructed from the accepted lock entries present on disk. Its verified SHA-256 is `0983b4df918d03b9579f5c4cd19488841e3314d0dbfb2c3e9b41d7a19593778a`. Root lock and server manifest hashes are `20790a98e96f3537aaac06d4e780a0ca0a1c19a1367c62c4d9de3ec902e252f0` and `be162318d7f41b404b2c9d82ad497480da35c1a389810c3ed55ef5d273b75256`. The five database pins are absent. Physical package contents were preserved. Test caches may differ.

Offline npm listing, all three builds, type checking, lint and formatting passed. All 56 tests passed (17 shared, six client, 33 server). Fixtures closed and workers exited. The final official npm audit reported zero findings at every severity, and both lockfile hashes held. All 24 original reference checks passed. Rollback verification is complete. The failed database security gate remains in force.

## Next Approved Action

Await owner approval. Proposed 5C-A is research on direct pg with reviewed SQL migrations, an isolated resolver workspace and a replacement PostgreSQL image. Dependency resolution, architecture changes, image selection and implementation require explicit permission.

## Handoff Instructions

Read AGENTS.md and this file, verify worktree, staging, reference checksums, lockfile and relevant tests, then confirm the owner-approved scope. Preserve original references and unrelated work. Update this handoff with actual batch results. Stop for conflicting requirements or scope changes.
