# Decision-focused migration trial — Phase 3 exit proposal
2026-11-29. Proposed prioritization, not approval to purchase or change accounts.

## Primary question
Can the user's engineering and productivity workload be replaced at <= USD 20 recurring monthly including fees, without unacceptable lost capability, human effort or quota exhaustion? The 121 recorded offline checks are supporting engineering evidence, not model-comparison results. Stop expanding generic synthetic queue tests unless an actual candidate exposes a critical failure.

## Refreshed public evidence
Official Go documentation (https://opencode.ai/docs/console/go/) lists $10 monthly, shared allowances, 20% five-hour and 50% weekly windows, and optional extra usage. Official console (https://opencode.ai/console/go?refer=similarlabs_coding-assistants_opencode) lists DeepSeek V4.1 Flash $100 model-equivalent monthly allowance on Go. Documentation snapshot (https://opencode.ai/v2/docs/console/go/) lists off-peak $0.15 uncached input, $0.60 output, $0.003 cache read per million tokens; peak $0.30/$1.20/$0.006. Cached documentation variants show different model limits, so verify the actual account's live model allowance and rates before starting. Go documentation lists supported external harnesses, and https://opencode.ai/docs lists Linux glibc ARM64 support; neither proves installed-version or PRoot compatibility. No checkout, account change, API call or inference made. Model ID and region requirements must be verified; synthetic/public non-confidential code only. Do not count temporary promotional quota as durable evidence.

## Proposed screening priority
A = existing Codex baseline; B = same Codex harness with documented supported Go model; D = native OpenCode with same eligible Go model; C = Pi, optional if comparison warrants its installation and budget. This changes priority, not the approved maximum runs or pass thresholds in protocol v1.1. Begin with A vs B, two B03/B05 tasks twice per arm (8 runs total); add D (4), then C (4) only when compatible, budgeted and informative. Preserve blocked-arm reporting. If matching Codex configuration is unsupported, mark B blocked and evaluate D, not an undisclosed substitution. Use isolated synthetic fixture worktrees, evaluator-controlled checks with actual access boundary, frozen versions, one worker and no production credentials.

## Minimal readiness gates
1. Confirm installed Codex version and supported Go configuration; actual client compatibility. No installation or credential handling until authorized.
2. Obtain actual checkout total and allowance telemetry; confirm Extra Usage off, region/model settings explicitly approved, no paid overlap without user consent. Existing Plus plus Go would be $30 list-price overlap before fees; recurring target after migration remains <=$20.
3. Read-only device preflight: require measured available RAM >=1536 MiB and free disk >=10 GiB; single worker, stop own trial worker below 1024 MiB or sustained unsafe swap growth, measured comparable baseline. Existing snapshot below RAM admission floor; no new sample in this checkpoint.
4. Enforce evaluator write isolation; verify actual task-level result, time and allowance reporting. No additional general queue simulation necessary before this.
5. Workspace and general chat are separate capability gates: official authorized document task, actual access and pricing, retention and policy applicability; may proceed in parallel with offline coding preparation, never claim full replacement until passed. No live evaluation dataset from Workspace data.

## Measurement and economics
For each accepted engineering task include all attempted inference, repairs, human time and reviewer costs. Record allowance deltas per window; separately record cash paid. Do not convert provider request-count estimates into task capacity. If each successful task (including attributed failed attempts) consumes p percent of monthly allowance, planning maxima with 20% reserve are floor(16/p) per five-hour window, floor(40/p) per weekly window, floor(80/p) monthly, assuming steady comparable workload and no other consumption. Use observed distribution and peak demands, not just averages. For example p=1 gives 16/40/80, p=2 gives 8/20/40. Separate peak/off-peak and model variants; account actual telemetry authoritative. No measured p yet. Free chat option and Workspace integration costs unverified. A $10 Go subscription leaves $10 nominal recurring headroom, excluding fees/taxes. Keep baseline subscription until comparison and economic gates pass.

## Decision now
Prioritize existing-harness compatibility, actual account and device preflight, and measured task-level performance. No Phase 4 paid run, migration, account setting changes, purchase or installation authorized by this document. Existing protocol remains proposed; approve budget and freeze exact versions and protected test fixtures before trial.

## Complementary chat option
Evaluate [OpenCode Go + ChatGPT Go + free Gemini](COMPLEMENTARY-SUBSCRIPTIONS.md) against the free-chat stack and actual local Plus billing. PHP 300 ChatGPT Go is secondary-source evidence only; app and scheduler parity must be verified. No purchase or downgrade.
