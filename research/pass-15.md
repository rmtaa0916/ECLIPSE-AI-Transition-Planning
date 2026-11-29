# Pass 15 — Diversified literature and practitioner research (2026-11-29)

## Scope and provenance
Added S151–S175: 10 academic papers (journal articles, working paper and preprints), 4 industry research publications, 8 practitioner articles, 3 trade/technology press articles. All 25 are outside Reddit/Hacker News; some are from common publishers or discuss the same underlying study. Prior 201 forum observation rows remain unchanged: do not count study participants, benchmark tasks or article readers as additional independent respondents. Source-access status is explicit in evidence.tsv; some sources reviewed at abstract/summary level. NBER working paper abstract text accessible but PDF screenshot and landing-page access failed; no visual/figure verification. Do not call all academic sources peer reviewed. No independent experimental reproduction.

## Academic findings
- S151/S152: METR's 2025 RCT measured 19% slower completion on 246 real tasks by 16 experienced open-source developers. The Feb 2026 follow-up explicitly warns of severe selection effects and concurrent-agent time measurement issues; latest productivity magnitude remains uncertain. Do not use the old slowdown as a current universal result.
- S153: peer-reviewed Empirical Software Engineering study with 151 participants, 95% professional. Initial task phase observational median 30.7% faster; downstream randomized evolution showed no significant change in time or quality. Underpowered for small/moderate effects; older task/model era.
- S154: NBER working paper, revised September 2026, matched event study of >500k GitHub developers. Estimated cumulative effect for autonomous agents: commits +240%, projects +80%, releases +30%. Not causal randomized evidence; do not compare percentages with different studies as equal metrics.
- S155: Doc2Harness preprint, 19 models x 3 builds x 328 test cases; top pass rate 53.05%. Evaluation is especially relevant to ECLIPSE infrastructure: separate build/test, scripted mock model, observe API requests, filesystem, exit code and stdout, use positive controls. This is not ECLIPSE performance.
- S156/S157: SpecBench and SWE-Bench Pro Verified preprints identify benchmark leakage, visible-test overfitting and task-verifier issues. Use held-out cross-feature tests and protected test files.
- S158: journal survey cautions that lower results on harder benchmark families cannot establish gaming on their own. S159/S160: longer-horizon benchmarks test real integration and persistent execution; historical configurations, not migration cost studies. S161: component-level harness preprint suggests context management, planning and tool design effects depend on model and task.

## Practitioner and industry findings
- S165: Classmethod engineer, Sep 14: same Fireworks V4 Flash 0731, three clean directories, one run per harness, identical Python task. All passed; OpenCode 68s/238856 input tokens, Pi 45s/19899, DSH 71s/148638. Input includes cache reads; not cash-cost ratio or robust ranking.
- S166: another Classmethod engineer reports switching daily work to Pi while retaining stable model-routing interfaces. Cheap research, strong review, separate vision/design routes. No full-stack budget verification.
- S167: Composio-associated 30-task same-model tool-use comparison: Pi 21/30, Codex and DSH 20, OpenCode and Claude 19, Hermes 18. Pi slower; incomplete cost measures and publisher interest.
- S168/S169: firsthand independent-site reports of daily/short-trial DeepSeek adoption. One publishes a working web template and reserves stronger models for hard or safety-critical work; another reports $1.87 at historical discounted pricing for 60M tokens during one weekend. No month-long comparable full-stack acceptance.
- S170: agent-log accounting tool author's illustrative prices are list-price estimates, not bills; separate usage telemetry from actual cash expenditure.
- S171: InfoQ reports Inkitt's resumable event-driven orchestration with short-lived workers, isolated credentials, staged verification and durable state. Small low-risk PR tasks, not unlimited autonomous engineering. S172: Fowler site guidance recommends structured preconditions and deterministic + inferential feedback controls. Guidance rather than experiment.
- S162: DORA report summary emphasizes system quality and workflow. S163: Stack Overflow May survey of 1,100 respondents reports 63% rarely/never autopilot, 60% block unapproved changes and 68% prefer single-agent setups. Self-selected. S164: 2026 survey announcement is preliminary coverage only.
- S173/S174: same earlier Harvard working-paper findings reported by InfoQ and Ars Technica; no independent replication implied. S175: referral incentive disclosed; downweight.

## Proposed experiment improvements
1. Measure accepted features/releases and review/rework time, not commits, lines or agent-produced patches.
2. Use sequential dependent tasks: subsequent change must preserve earlier functionality, not only solve each issue in isolation.
3. Use scripted model fixtures, independent observers and positive controls to exercise BRIDGE receipt, retry and recovery behavior even without paid inference.
4. Keep test oracles outside worker write access; include held-out integration scenarios, deliberately failing controls and no-op baseline.
5. Compare harness overhead (system/tool preamble, cached and uncached tokens, requests, latency), separate from model inference and actual expenditure.
6. Treat academic evidence as method-level triangulation rather than current product-specific budget evidence.

## Saturation
Source registry now has 175 distinct URLs; 25 new non-Reddit/HN publications. Existing 201 selected forum observations remain unchanged. The diversified pass adds deeper mechanisms for evaluation integrity and downstream maintainability, reinforcing the need for local trials. It is not an eligible 20-account qualitative batch. Formal saturation remains unconfirmed; no new denominator or percentage invented. Continue with primary ACM/IEEE articles, ACL Anthology and USENIX security studies, replication artifacts, official benchmark datasets and firsthand engineering blogs across DEV, Zenn, technical company blogs, and other independent venues. Explicitly avoid counting mirrors/news coverage as new empirical studies. No purchases, installations or production edits.
