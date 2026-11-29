# Pass 10 — 2026-11-29

## Evidence audit
Added S102–S114: 13 forum URLs with selected full-page passages inspected. Registry now contains 114 distinct URLs (75 forum, 26 incident, 6 policy, 4 project, 3 benchmark). Added 27 coded observations, including one merged cross-thread account (S103/S108, same public handle). Programmatic read-back across five observation files confirmed 118 rows, 118 unique observation IDs, 118 unique primary source-and-locator pairs, and 46 distinct primary source IDs. These checks establish row uniqueness, not respondent independence. Earlier cross-pass identities are not yet exhaustively matched. No controlled ECLIPSE trials executed.

## Thematic distribution of coded observations
| Primary theme | Count |
|---|---:|
| Quota/economics | 34 |
| Migration | 21 |
| Quality | 12 |
| Bounded implementation | 11 |
| Productivity | 10 |
| Hardware | 10 |
| Latency | 8 |
| Harness | 6 |
| Completion | 3 |
| Privacy | 3 |

These counts describe deliberately selected and single-primary-coded passages, not a prevalence estimate. Technical incidents and benchmark reports are separately indexed. Themes overlap conceptually.

## Findings
- S102–S105: underutilization makes PAYG cheaper for some users, while heavy users value Go subsidy; direct inference is often reported faster. One respondent reports $4–6/month direct API after leaving Go; another reports under $0.20 in direct fallback over 30 days while keeping Go. One report shows near-99% cache and $0.9301 over two days; this does not establish month-long spend. The Pi report with 1.91B cache-read tokens also uses Opus, so it is not a $10 total replacement.
- S106: historical one-month exclusive DeepSeek/OpenCode coding user reports acceptable tradeoff despite weaker large-context recall and hours of tool setup. No explicit spend or general-chat outcome. S107/S108: hybrid usage, variable speed and quality, and occasional steering continue to recur. Noncoding Go usage reports are not evidence that this use is permitted by plan policy.
- S109: recurring summaries can work, but existing document formatting is difficult; original post is a migration question with promotional Pro access, not an outcome.
- S110/S111: free Gemini can be constrained; a year-long user reports hitting a five-hour cap after 15 questions, and another historical writer intends to return to ChatGPT. No universal quota inferred.
- S112: historical Docs entitlement/interface reports include a counterexample of the feature returning quickly; cannot infer permanent removal or a current outage.
- S113: early chat migration reveals cross-chat memory differences; a separate user reports successful EPUB organization through Antigravity, not Gemini web chat. Test context continuity independently of file operations.
- S114: two users in same thread report partial long-document retrieval. This reinforces earlier incomplete-data reports; no universal 50-page limit inferred.

## Saturation
No clearly new major coding failure theme in this batch. Productivity evidence further distinguishes formatting preservation and cross-chat continuity, both part of the previously identified productivity-equivalence gap. Treat Pass 10 as one provisional zero-new-major-theme candidate (27 observations). Pass 9 interrupted the earlier provisional streak. Confirmed consecutive zero-new-theme batches remain 0/3 because identity audit and independent theme review are incomplete. Keep historical 12/16 topic coverage as a subjective classification; do not interpret it as saturation or upgrade it solely from URL counts. Explicitly retain separate low-evidence productivity-equivalence gap. Nominal collection: 114/150 URLs, 118/200 observations, 26/25 incidents, 0/8 controlled benchmarks.

## Decision gate refinement
Test subscription vs metered usage under equivalent engineering tasks, including accepted output, elapsed time and human interventions. Estimate actual monthly cost from representative sessions, not cache-read tokens alone. For productivity, compare free ChatGPT and Gemini on synthetic multi-page documents, formatting, context recall across sessions, scheduled tasks and authorized real writes using existing transport. Do not assume Gemini AI Plus is necessary. No purchases or production changes.

Next: respondent identity audit, targeted sustained migration accounts with explicit full costs, and neutral-community sampling; controlled local benchmarks remain essential. Avoid additional repetitive incident searches unless a new decision-critical failure is uncovered.
