# Working on ScamShield

The owner is a fresher full stack developer and has final authority over product, design, architecture, Git and deployment. Teach the reason for each change in plain language.

## Permission workflow

1. Read the current owner request, this file, the project decisions in README.md and the route map. Consult both original PDFs and the relevant Stitch files. Disclose missing or unreadable references.
2. Inspect locally using read-only operations. Preserve unrelated work and never print secrets. Treat Stitch HTML as reference material. Do not execute its scripts or fetch its assets automatically.
3. Understand, clarify in small batches, discuss alternatives and propose one independently testable change. Before implementation use the master prompt headings covering understanding, clarification, proposed and alternative approaches, files affected, F01–F20, dependencies and commands, acceptance criteria, testing and approval. Include cost, security, rollback and expected results.
4. Obtain explicit permission for the specific batch. Planning approval authorizes planning only. A previous phase, roadmap, or this document cannot authorize the next action. Ask again when scope changes. On unexpected issues, explain before expanding scope.
5. Within approval, implement, test, explain and review. Report files and commands, actual test results, untested items and reasons, risks, manual verification and rollback. Explain relevant diffs and suggest any Git action separately. Stop for the owner's next approval.

## Boundaries

- Require approval for writing files, installations, initialization, configuration, schema and data changes, Git operations that change state, deployments, third-party calls and destructive actions. Never stage, commit, fetch, push, change Git configuration or contact a registry by inference.
- Verify package identity, version availability, security advisories, engines/peer compatibility, maintenance, licenses and lifecycle scripts in a separately approved network-access step before installation. Present changes to provisional pins for review. Authorize downloads, installations and scripts explicitly.
- Preserve both root PDFs and all 22 Stitch files. Verify the checksum manifest before and after implementation. Never overwrite unrelated work, use destructive Git cleanup, or delete untracked references. Rollback is a separately approved, path-specific operation.
- Keep paid usage at ₹0. No automatic upgrades or subscriptions. Verify service terms, privacy, retention, quotas and security before integration. Present costs and alternatives for approval if free services cannot meet security needs.
- Protect private environment files. Use only placeholders in example files. Never persist original messages in databases, logs, browser persistent storage or analytics. Use synthetic data in tests, including isolated databases. Do not transmit user data externally without the approved design, notice and permission.
- Treat every security control, test, integration, recovery procedure and accessibility target as pending until verified with evidence. Track F01–F20 with applicability, status, files, tests, residual risk and approvals. Never claim the reference checklist's sample tests as ScamShield results.
- Preserve Stitch's identity. Ask before changing a design or substituting an asset. Review missing screens when rendered. Activate navigation and controls only when their real behavior exists.

## Persistent Project Context

- Read AGENTS.md and MEMORY.md before substantial project work. Verify the current repository state, including the worktree and relevant checksums, instead of relying on memory alone.
- Consult README.md, the package manifests, root lockfile, route documentation and original references when needed. Resolve stale or conflicting memory against verified repository evidence and approved requirements.
- MEMORY.md is a derived handoff. It never authorizes a future batch. Obtain explicit owner approval for scope expansion. Stop for clarification when requirements or permission boundaries conflict.
- After every authorized batch, update MEMORY.md with actual results, decisions, blockers and the next action. For a read-only batch, report the proposed memory update and wait for write permission. Keep entries concise and free of secrets and personal information.
- All existing permission, security, privacy and reference-preservation instructions continue to apply.
