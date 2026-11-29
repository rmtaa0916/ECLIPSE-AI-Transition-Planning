# Pass 6 — Evidence saturation (2026-11-29)

## Audit counts
Previous: 40 unique URLs. Added S041–S057: 10 forum discussions and 7 technical reports. Current total: 57 (29 forum, 21 incident, 4 project, 3 policy). In pass-06-observations.tsv, 21 selected narrative observations have source IDs and locators. These are distinct selected passages, not proven independent developers across all passes. Earlier sources are not yet fully respondent-coded. No production tests executed.

## New or refined findings
- S041: incomplete actual network functionality despite a completion claim; reinforces the existing premature-completion theme. Add behavioral integration testing.
- S042: one commercial multi-agent user seeks migration for data protection despite satisfaction with DeepSeek's performance; reinforces the privacy/compliance gate, independently of cost.
- S045: some actual reported full migrations exist, including a $40 subscription and multiple-subscription combinations; other respondents retain frontier providers. S049 reports department-wide Azure-hosted DeepSeek migration and 75% cost savings, without independent confirmation. Neither establishes equivalent performance within the $20 target.
- S051/S053: Google Workspace auth reports separate successful discovery from authorized execution; Google-side setup may explain S051. S052/S054: expiry-related non-401 handling; group related incidents, do not infer frequency.
- S055: tool readiness at first model request; explicitly test cold start and a functional tool call.
- S056: Pi session writer collision reinforces external execution leases.
- S057: reporter later isolated exit hang to pi-lens, not Pi core; test baseline before extensions. Preserve correction rather than counting the initial attribution as a separate defect.

## Saturation
Six high / six moderate / three low / one unvalidated categories remain a subjective topic-coverage classification, not a statistical measure. S045 and S049 improve evidence for reported full migration, but duration, workload, cost and independent results remain incomplete. Google Docs reports strengthen failure evidence, not production success. The batch contains a newly distinguished integration failure class (authentication state/expiry), so it does not meet a zero-new-major-theme stopping rule. Three consecutive zero-new-theme batches: not established. No population-level migration rate or incident frequency inferred.

## Test plan additions
- Functional completion: verify observable behavior, not UI or agent assertions.
- Readiness: validate required tool inventory and authenticated read against synthetic documents.
- Credential lifecycle: test expiration, refresh, revocation and recovery without exposing tokens.
- Harness lifecycle: one writer per session; verify final output, exit state, orphan process count and bounded retries.
- Compare minimal Pi and OpenCode under identical provider/model, with no extensions initially. Preserve existing transport and production state.

Next: cross-pass respondent deduplication, further neutral-community sampling and sustained workload reports; prioritize Android/ARM64 and actual migration within the $20 budget. Do not claim source-count targets equal saturation.
