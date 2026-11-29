# Migration roadmap — milestone-driven

Status as of 2026-11-29. Phase numbers below are project phases; trial stages inside the protocol use separate stage names.

| Phase | Status | Deliverables / exit criteria |
|---|---|---|
| 1. Research expansion | Collection target met | Historical archive and registry; formal saturation not claimed |
| 2. Knowledge consolidation | Consolidation milestone complete | Master report, README, evidence matrix, decision log, methodology, protocol and roadmap reviewed; historical files unchanged |
| 3. Architecture and compatibility | In progress — [readiness audit](phase-3/READINESS.md) | Read-only repo/transport audit, current policies, account readiness, supported clients, offline fixtures, device ceilings, baseline, no unresolved critical blocker |
| 4. Experimental validation | Pending | Matched screening and full evaluation with all attempts and integrity gates |
| 5. Economic/productivity validation | Pending | Seven-day stability and 30-day representative cost/productivity evidence |
| 6. Isolated integration | Pending | Candidate adapter/worker integration, regression and rollback drills, no production data |
| 7. Production transition | Not approved | Explicit user approval, gradual cutover, monitoring, compliant rollback; cancellation only when all requirements pass |

## Phase 3 work packages (in dependency order)
- **C01** read-only inventory of existing ECLIPSE/BRIDGE commits, actual transport call sites, polling intervals, queue and receipt schemas, scope and retention practices. Record only sanitized paths and findings. No configuration change.
- **C02** recheck S001/S099/S100/S101/S224–S233, actual account entitlements, regional price/taxes, model ID/effort, client support, quota and retention; determine whether Workspace requirements apply to each current access path. Policy dates in Pass 19 are reported snapshots, not legal advice. No assumption of noncompliance.
- **C03** inspect device baseline and supported architecture (RAM, PSS, swap, disk, process limits), verify package/source provenance and choose conservative stop thresholds; no third-party installation without approval.
- **C04** construct isolated offline synthetic fixtures and independent oracle, fault cases, workload manifest, data handling checklist; freeze exact candidate versions and run log. A blocked arm remains blocked.
- **C05** if explicitly authorized and permitted, minimal real Workspace read/update for a legitimate synthetic task, genuine user approvals; record only allowed non-content status. Check rollout, revision protection, structured errors, quotas. No systematic probing or evaluation dataset from obtained data.
- **C06** finalize trial budget and gates before any paid inference; retain baseline. Review readiness record with user before Phase 4.

## Time-sensitive priorities
Prior research recorded Dec 31 2026 expiry of Go DeepSeek retention agreement, Feb 1 2027 Workspace AI access requirements and Apr 1 2027 scaled billing enforcement. Revalidate official terms and date before activation; plan applicable adapter compliance before deadline, not an unsafe bypass if blocked. No arbitrary completion deadline for seven/30-day observations. No scheduled jobs or paid services created by this roadmap.

## Stop/rollback
Block on unauthorized scope, credentials or confidential data, approval denial, unsupported provider, quota exhaustion, critical acceptance failure, or unsafe device resource trend. Reconcile durable receipts before retry. Preserve previous validated, permitted configuration; if legacy transport becomes impermissible, stop affected capability instead of reverting to it. Explicit authorization required for installations, billing, account changes and production deployments.

## Phase 3 current checkpoint
Published transport seams mapped; installed-device inventory succeeded through the existing BRIDGE and confirmed local checkout divergence, tool availability and limited RAM headroom. 34 synthetic assertions passed (18 contract + 16 quota model). Actual installed call paths, stable resource baseline, protected production fixtures, official Workspace adapter compatibility and approved trial budget remain open. See [phase-3/READINESS.md](phase-3/READINESS.md). No promotion to Phase 4.

B03/B05 screening acceptance contract and executable trace oracle drafted; 22 oracle self-controls passed, not candidate acceptance. Protected mock/harness wiring and implementation controls still pending. See [screening acceptance contract](phase-3/SCREENING-ACCEPTANCE.md).

Screening reference harness: 5 nominal traces accepted, 7 intentionally faulty variants rejected; in-memory only. Persistent crash/restart and protected evaluator remain open.

Synthetic persistent B05 fixture: 16/16 local SQLite checks passed across four abrupt child-process exits. Clean bounded subprocess execution, faulty implementation controls, external effect semantics and production-facing evaluator still pending.

B05 bounded SQLite reference: 20 nominal checks and 5 defect controls passed; deterministic repeat verified. Supersedes overlapping fork fixture checks. Protected evaluator and production-facing integration remain open.

B05 concurrency reference: 25/25 nominal assertions across five repetitions, 3/3 mutation controls detected; evaluator and worker split into files. Enforced evaluator isolation and installed-device compatibility remain open.

**Decision-focused redirect:** prioritize account/client compatibility, device preflight, protected task evaluation and allowance-per-accepted-task evidence over further generic queue simulations. Proposed staged A/B-first screening within the existing 16-run ceiling; see [decision-focused trial](phase-3/DECISION-FOCUSED-TRIAL.md). No promotion or purchase yet.
