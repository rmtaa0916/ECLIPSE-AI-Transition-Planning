# Pass 11 — 2026-11-29

## Evidence audit
Added S115–S128: four comparative evaluations, six forum sources, three official policy/guidance pages, one historical policy documentation incident. Registry total 128 distinct URLs (81 forum, 27 incident, 9 policy, 4 project, 7 benchmark). One forum source could only be inspected as a search excerpt and was excluded from observations. Twelve new coded observations bring the cumulative total to 130. These are selected passages, not proven independent respondents. No ECLIPSE benchmarks or independent reproductions were run.

## Findings
- S115: October preprint comparing 17 verification designs across seven models reports independent critic review gains of 5.9–9.5 percentage points on Terminal-Bench and 3.9–6.6 on SWE-bench, at relative cost 1.13–1.25 and 1.00–1.04. Rejection-based completion checks can cost substantially more. These are averages across models and tasks, not guaranteed ECLIPSE effects. Keep deterministic acceptance and separate reviewer.
- S116: harness research finds component benefits depend on model and task; structured tools and task-specific subagents help in evaluated settings; compression and generic subagents can hurt repository generation. Do not add complexity merely to increase autonomy.
- S117: nine-harness comparison on 89 Terminal-Bench tasks using DeepSeek V4 Flash max: Codex 73, Maka 69, Pi 66, DSH 65, OpenCode 58. Mixed outcomes on 56/89. One repetition, selected final attempts, DSH later cohort and repairs/reruns; Maka publisher interest. Descriptive evidence only.
- S118: local 270-run factorial reports stronger harness than quantization effect across three harnesses and three levels; model natively low precision, 30-task sample, large Mac Studio. Not applicable to 8GB Android local inference.
- S119–S123: unadjudicated audit findings, forecast timeout, inconsistent provider tool/format performance, scope creep, independent review, test integrity, and conflicting version-change reports. Preserve actual outcomes and reversals. S124 excerpt only.
- S001, rechecked: official OpenCode Go page lists DeepSeek zero-day retention subject to monthly agreement valid through December 31, 2026. S128 shows historical documentation gap resolved September 5, not proof of a privacy violation.
- S125: direct DeepSeek API terms distinguish downstream end-user processing from linked privacy policy; no explicit API ZDR duration established in reviewed text. S126/S127: OpenRouter retention varies by endpoint, and ZDR excludes application logs, metadata, tools and residency; account-level and per-request response-cache treatment differ. Vendor statements are not independent compliance audits.

## Saturation
Earlier coding themes recur. Policy expiry and endpoint-specific retention clarify existing privacy requirements and introduce a specific operational control, rather than proving an entirely new broad theme. Twelve coded observations are below the nominal 20-account batch threshold. Confirmed zero-new-major-theme streak remains 0/3. The previous 75% high/moderate topic coverage remains a subjective classification; do not count added benchmarks as proof of readiness. Cross-pass identity audit still incomplete. Research collection: 128/150 URLs, 130/200 observations, 27/25 incidents, 7 comparative evaluations, 0/8 ECLIPSE tests.

## Trial protocol refinements
1. Same model/provider/task across Codex, Pi and OpenCode; explicitly record version, routing, settings, timing, all attempts, and accepted outcomes.
2. Hold out acceptance checks; forbid weakening/removing tests merely to make them pass. Verify no scope creep.
3. Compare implementation-only vs implementation + independent read-only reviewer; reviewer proposes evidence-based corrections, then re-run deterministic checks.
4. Validate behavior, not number of audit findings. Score false positives and missed defects.
5. Fail closed if data-policy requirements cannot be verified for an endpoint. Recheck time-limited terms before expiry or provider change. Use synthetic fixtures, narrowly scoped access, redact secrets, and prohibit sensitive research data in public planning records and unapproved services.
6. Capture resource lifecycle metrics and budget per accepted task. No production changes or paid purchases.

Next: focus on identifiable sustained workload reports and respondent-level audit; further source accumulation alone will not resolve ECLIPSE compatibility.
