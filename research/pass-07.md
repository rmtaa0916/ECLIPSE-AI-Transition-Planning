# Pass 7 — 2026-11-29

## Audit
Added S058–S072 (15 unique source URLs: 10 forums and 5 incident reports). Total 72 URLs: 39 forums, 26 incidents, 4 projects, 3 policy pages. Twelve new sources had relevant full-page passages inspected; three were search-excerpt-only and excluded from the formal observation table. The current pass codes 17 selected narrative observations; cumulative coded observations = 38 (21 in Pass 6 and 17 in Pass 7). These are not proven independent respondents across passes. No technical defect reproduced or controlled ECLIPSE benchmark run.

## Findings
- S058: headless RPC caller falsely reports failure while compaction continues; require correlated late result reconciliation before retry. S059: interrupted tool state may not persist; keep external receipts. S060: independent commenter reports completed answer discarded by supervisor when an extension prevents clean exit. Distinguish tool completion, answer durability, agent exit, and process cleanup.
- S061: historical large-session copy bottleneck measured in a security-scanned environment; closed via linked fix October 23. S062: historical OOM while listing large sessions. Verify current release rather than assuming persistence.
- S063: repeated local-model tests reportedly favored OpenCode over Oh My Pi; not a controlled same-model cloud comparison. Do not equate lighter memory footprint with higher correctness.
- S064: successful direct-API migration and partial delegation coexist with a user reporting $3/day direct inference versus $20/month subscription. Cost depends on actual work, cache and subsidy. S068: user corrected initial quota attribution after changing harness; provider price alone cannot predict consumption.
- S065: Android PRoot usage reported, including months of Hermes gateway operation with upgrade friction. S070: excerpt-only report of Android killing agents in the background despite battery settings; verify root cause and repeat locally. S071/S072 excerpt-only, require follow-up.
- S066: detailed four-week hybrid report shows valuable sustained workloads but uses Claude Pro plus Go, exceeding target. S067/S069: favorable costs self-reported, without controlled verification.

## Saturation
The five incident reports reinforce existing timeout, persistence, lifecycle and resource themes; distinguish false failure and missing durable receipt as test cases. No clear new major theme in the 17 fully coded narrative passages, but batch is below 20 and cross-pass deduplication is incomplete. Do not count it as one completed zero-new-theme batch. Keep 6 high / 6 moderate / 3 low / 1 unvalidated topic classifications; they are judgments, not measured saturation. No population inference. The 25-incident collection target is exceeded, not an assurance of current defect frequency. Prioritize full $20 migrations and sustained workload measurements over additional similar incident reports.

## Trial additions
- Inject delayed responses and verify late completion cannot lead to double execution.
- Interrupt tool execution; verify external receipt and durable state reconciliation.
- Simulate completed response with lingering process and confirm no lost answer or duplicate action.
- Run bounded long-session recovery, peak PSS, swap and disk tests.
- Evaluate same provider/model in each harness. Include a current version and compare against verified fixes.
- Measure actual quota and cost per accepted task; separate direct API cost, subscription usage, and human supervision.
- Test Android background termination and restart using supported device settings; retain existing production controller.

Next: finish cross-pass deduplication, sample independent sustained migrations (including negative outcomes) and code at least 20 relevant accounts per formal batch. No production changes.
