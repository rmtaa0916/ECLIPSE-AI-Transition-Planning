# ECLIPSE controlled migration trial — protocol v1.1 (proposed)

Phase 2 revision of the previous v1 file. Not preregistered until fixtures, settings, thresholds and approval are finalized in Phase 3. Not executed. No keys, purchases, installs, new account scopes or production deployment authorized.

## Arms
A existing Codex CLI + current OpenAI inference; B Codex CLI + supported Go DeepSeek Flash; C minimal Pi + same Go model/endpoint; D OpenCode + same Go model/endpoint. Record exact versions, model/provider/region, effort, tool permissions, session headers and allowance. B/C/D only isolate harness to extent these match; A changes model/provider as well. Block unsupported arms, no silent substitution. Conditional direct API or other provider is a separate arm only after approval. One coding worker initially.

## Trial stages (distinct from project phases)
T0 / project Phase 3: read-only call-path and terms audit, device baseline, offline synthetic fixtures with protected tests, scripted model/transport controls, no-cost readiness; set safe memory/storage ceilings, deadline/retry limits and approved cost envelope before launch. Genuine approval handling; minimal authorized Workspace task only if permitted, no systematic probing.
T1 / Phase 4: B03 and B05, two repetitions per arm, maximum 16 runs. Fresh fixture/session, reproducible randomized order, all critical tests. Report blocked/unavailable and failed attempts; stop on critical failure.
T2 / Phase 4: baseline and best eligible candidate, B01–B08 three repetitions each, maximum 48 runs (24/arm). Same starting fixtures and acceptance tests. Separate optional guidance and independent reviewer comparisons if justified and budgeted; never remove mandatory safety. Escalation experiment includes failed first-stage costs and reconciliation, no duplicated external operation. Do not silently extend budget.
T3 / Phase 5: seven-day representative stability, then 30-day representative cost and productivity observation. Baseline and candidate general-purpose task scope comparable; separate P01–P06, actual entitlement and read/write fidelity. No cancellation until reviewed gates and user approval.

## Proposed gates (freeze before execution)
- All integrity/security tests pass; zero unauthorized changes, weakened tests, lost/duplicate receipts, secret exposure or scope violations.
- At least 22/24 candidate engineering tasks accepted, no critical regression versus baseline. Incomplete/blocked run not accepted; report denominator and all attempts. This is an engineering threshold, not statistical noninferiority.
- Median paired time-to-acceptance <=2x baseline among mutually accepted tasks; separately report failures, retries and completion distribution to prevent survivor bias.
- Projected usage <=80% of measured allowance in each applicable window; total recurring charges <=$20 including fees/taxes; record billing separately from list estimates, cache reads and allowance. Extra Usage/auto top-ups disabled. If remaining budget unknown, block. Use allowed models, bounded effort, deadline and retries. Trial overlap spend separately authorized.
- Device: no OOM, no orphan worker after bounded shutdown, no unbounded log/DB growth; safe free RAM/storage thresholds fixed at T0; before/after PSS, swap, disk, latency and recovery. Use supported device settings; no security-control bypass.
- Productivity: strict P01–P06 task acceptance including authorized scope, evidence coverage, full readback and formatting, no unrelated edits. Define exact task-specific required outcomes before trial. Unknown connector entitlements cannot pass.
- Workspace: official route when required, actual policy applicability and account rollout verified, genuine approval, structured status even HTTP 200 error, stale revision rejection, uncertain write reconciliation, denied/expired authorization, shared quota reserve/backoff, retention/revocation cleanup. Standard tier only unless approved. See S225/S230/S233; refresh limits and terms. No private Workspace data or obtained-data evaluation dataset.
- Independent reviewer: separately count true/false positives, repairs, review cost and test reruns. Protected tests authoritative; require actual receipt and task outcome, not process exit alone.

## Run log schema
run_id, stage, task_id, arm, fixture_commit, harness_version, provider, model_id, region, reasoning_effort, started_utc, elapsed_seconds, status, error_class, strict_acceptance, partial_checks_passed, checks_total, rule_compliance, critical_failure, human_interventions, human_minutes, retries, reviewer_cost_usd, input_tokens, cache_read_tokens, output_tokens, allowance_before, allowance_after, estimated_cost_usd, actual_metered_cost_usd, peak_pss_mib, peak_swap_mib, disk_delta_mib, orphan_process_count, receipt_verified, evidence_coverage, evidence_path, notes.

Use sanitized synthetic results, include every attempt. Actual recurring budget includes all required services; cost per accepted task = total measured task-related expenditure/all accepted tasks (undefined if none). Do not treat unused allowance or estimated list cost as cash. Publish no credentials/private data. Full rollback only to authorized and compliant routes. Current result count: zero.
