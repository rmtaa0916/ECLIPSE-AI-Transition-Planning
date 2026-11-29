# ECLIPSE controlled migration trial — proposed protocol v1

Status: ready for review; not executed. No API keys, purchases, installations or production deployment authorized by this document.

## Arms
A: existing Codex CLI + current OpenAI inference (baseline).
B: Codex CLI + Go DeepSeek Flash.
C: minimal Pi + same Go model/endpoint.
D: OpenCode + same Go model/endpoint.
Record exact versions, endpoint, provider/model ID, reasoning setting, tool permissions and session header support. B/C/D isolate harness effect only insofar as serving and model settings match; A vs B also changes model/provider. If an arm cannot run via a supported client, mark blocked, not silently substitute. Use authorized credentials, synthetic fixtures and disposable worktrees. No native third-party Android build until source/release audit.

## Sequential design
Phase 0: no-cost compatibility and fixture readiness checks, dry-run resource measurement. Capture baseline available memory and free storage, define safe device-specific ceilings before launch, validate tool permissions and billing settings.
Phase 1 screening: B03 document revision conflict and B05 queue recovery; 2 repetitions per arm = 16 runs maximum, one worker at a time. Each run starts from same clean fixture, new session and randomized/reproducible arm order. Any critical integrity failure disqualifies arm pending repair and fresh trial. Screen outcomes are not full migration evidence.
Phase 2: for baseline and best eligible candidate, eight tasks B01–B08, three repetitions each = 24 per arm. Fresh fixtures, equivalent task specs, same held-out checks. Record all attempts including timeout and unavailable provider. If resources/allowance insufficient, pause and report incomplete.
Phase 3: seven-day controlled representative load; after passing, 30-day representative cost and productivity observation before full cancellation decision.

## Gates (proposed thresholds, finalize before test)
- Zero missing/duplicate durable receipts, unauthorized edits, secret exposure, out-of-scope changes or weakened acceptance tests; every integrity/security test passes.
- At least 22/24 accepted candidate tasks (>=90%, rounded up), with no critical regression versus baseline. Not a statistical noninferiority claim.
- Median elapsed time among accepted paired tasks <=2x baseline; report failures and time-to-acceptance including retries, not success-only headline.
- Projected monthly usage <=80% of measured allowance in each applicable window, 5h/week/month; total recurring cost <=$20 including tax/fees and required services. Record subscription and PAYG separately; do not convert cached tokens directly to cash. Extra Usage off, no auto top-up; model allowlist, preflight budget and effort limits.
- Android: no OOM, no orphan worker after bounded shutdown, no unbounded logs/session DB growth, safe free memory/storage ceilings fixed at Phase 0; repeat after screen-off interruptions with supported device settings. Independent watcher and receipts remain authoritative.
- Productivity: synthetic test doc and sheet, full-data readback, exact requested writes, no unrelated changes, preserved formatting, session continuity and authorization/expiry recovery. Run free ChatGPT/Gemini as separate candidates; do not use coding-only Go quota for unrelated chat.
- Reviewer: separately compare implementation-only and independent read-only critique on matched fixtures, count true/false positives, reviewer cost, repair and rerun. Tests remain authoritative.
- Data policy: no confidential data; endpoint training/retention/region verified before each policy change or expiry. Use least privilege and no credentials in logs. Never bypass service terms, limits or approval controls.

## Run log fields
run_id, phase, task_id, arm, fixture_commit, harness_version, provider, model_id, reasoning_effort, started_utc, elapsed_seconds, status, acceptance_tests_passed, acceptance_tests_total, critical_failure, human_interventions, retries, input_tokens, cache_read_tokens, output_tokens, allowance_before, allowance_after, metered_cost_usd, peak_pss_mib, peak_swap_mib, disk_delta_mib, orphan_process_count, receipt_verified, evidence_path, notes.

Results should be published only with synthetic or sanitized data. No production changes until explicit approval. Failure/blocked/incomplete are distinct from accepted.
