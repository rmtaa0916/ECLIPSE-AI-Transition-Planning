# Pass 5 — 2026-11-29

## Ledger audit
27 original URLs located and topics confirmed: 3 official policy pages, 6 discussions, 14 technical incidents, 4 compatibility projects. Added 13 distinct discussion URLs, for 40 total (3 policy, 19 forum, 14 incident, 4 project). These are URL-level counts, not unique people. The first 27 were not exhaustively coded; new entries had relevant narrative excerpts inspected. No technical incident was independently reproduced. S039/S040 share a likely respondent; S016/S017 share a timeout theme and are not independent proof of an identical cause.

## Decision-relevant evidence
- S033/S034: migration intent, negative and positive experiences; S034 includes a longitudinal counterexample: a user initially reported no need for Codex, then later resubscribed for planning/review after trying several providers and harnesses. Count this as one trajectory, not two people.
- S029/S030: daily backend/agent workloads can exhaust even inexpensive subscription capacity; actual quota telemetry needed.
- S036: one user reported OpenCode at 1–1.5 GB per CLI instance versus Pi at 300–500 MB. No controlled Android measurement.
- S038: one Pi user reported premature implementation and destructive reset with MiniMax; do not assume causation from the harness alone. External permissions and acceptance checks remain mandatory.
- S039/S040: cancellation after two days due to repeated errors, likely duplicate reporter; historical quota changes should not be represented as current.
- S001: current Go documentation identifies Pi and Codex as supported clients, with session header requirements and no future compatibility guarantee.
- S003: Command Code's $1 plan plus processing fee is a possible low-cost coding trial, not proof of production suitability.

## Revised experiment
Use the same model and provider with OpenCode and Pi first, in comparable isolated worktrees. Test one task at a time. Measure peak PSS, swap, disk growth, tool-call reliability, time to acceptance, quota used, and interruption recovery. Add Codex with alternative inference only if compatible and authorized. Keep the existing BRIDGE controller and production transport unchanged. Do not treat lightweight harnesses as security boundaries.

## Coverage assessment
Retain previous classifications: 6 high, 6 moderate, 3 low, 1 unvalidated. New observations reinforce existing themes (migration reversal, quota exhaustion, harness resource differences, safety controls). They do not justify raising topic coverage or claiming saturation. No consecutive zero-new-theme batches formally established; no independently measured benchmark yet.

Next priority: code individual respondent trajectories (including reversals and duplicates), sample fresh mature-infrastructure and long-running agent reports across communities, and test candidate harnesses with synthetic workloads. Do not publish secrets or confidential project details.
