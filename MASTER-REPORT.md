# Master research report — Phase 2 baseline

**Evidence cutoff:** 2026-11-29, Pass 19. **Decision:** proceed to compatibility preparation, not full migration. This is a synthesis of the existing registry and reports, not fresh independent replication or a current entitlement guarantee. Source IDs resolve in [evidence.tsv](evidence.tsv).

## Executive decision
Test a replaceable low-cost coding worker under the existing ECLIPSE controller, with independent review, deterministic acceptance and bounded escalation. Keep the present subscription as the comparison baseline until measured workload, total recurring expense, document fidelity and operational safety justify a change. Do not rebuild the controller or replace the existing production transport prematurely. Evaluate official Workspace access urgently in parallel with coding compatibility, subject to user authorization and policy applicability.

## Evidence inventory and quality
| Class | Count |
|---|---:|
| Forum | 100 |
| Incident | 28 |
| Academic (mixed journal, conference, working paper and preprint) | 37 |
| Official policy/documentation | 20 |
| Practitioner | 19 |
| Comparative benchmark | 12 |
| Industry research | 11 |
| Compatibility project | 7 |
| Publication | 3 |
| Total | 237 |

237 distinct URL strings, 201 unique observation IDs from 71 primary source IDs, no unmatched primary source ID. 100 community URLs (75 Reddit, 25 HN); 121 Reddit and 80 HN observations. 137/237 URLs outside those platforms. 12 records are explicitly search-result-only; 27 seed records are recorded as topic-confirmed only. Not all papers are peer-reviewed or full-text reviewed. The registry includes overlapping studies, related incidents, vendor reports and derivative journalism. Observations are not independent people. Earlier codebook was retrospectively frozen; primary-code novelty stopped after P9, but formal saturation remains 0/3 confirmed batches. Numerical collection targets met. Do not infer prevalence or certainty from counts. Ten selected migration cases cleared none of all five strict eligibility criteria together; this is not an exhaustive proof of impossibility ([eligibility screen](research/migration-eligibility.md)).

## Synthesis and competing evidence

### Economics
Go is a candidate for sustained coding; metered inference may win for bursty low-volume work. S103/S108 report $4–6 monthly direct use after leaving Go; S138 reports $2.91 in 30 days and a $14.97 peak month. Conversely S130 reports >$100 in 30 days and S133 records very expensive parallel/review workloads even with high cache reuse. S143 reports accidental expensive-model selection. S210 simulates cascade GPU-hour savings (not subscription savings); S211 identifies cost-estimation and ranking uncertainty; S212/S213 show repeated actions and variable token consumption. Price per token and cached tokens are not price per accepted task. Measure all attempts, review, retries, labor, time and actual allowance. No promised unlimited or free inference.

### Harness and model capability
S117 same-model nine-harness report favors Codex and Pi over OpenCode on that run set; S165 and S221 show lower Pi input overhead on small tasks. S167 differs in ranking and is commercially affiliated; S185 reports comparable Pi/Codex acceptance with corrected estimated cost. S202 shows structured feedback can help a weaker model while adding cost to a stronger one; S205 reports variable Flash results across repeats. Different tasks, endpoints, versions, settings, reruns and vendor interest prevent a universal ranking. Use A/B/C/D matched arms, then a separately measured cheap-first cascade. Independent reviewer can help (S115) but is not a substitute for protected tests. Native Android projects (S145–S150) remain exploratory: no provenance or target-device resource verification.

### Engineering integrity and operations
S155–S157, S177–S182 and S192 show why passing visible tests or partial rubrics is insufficient. S151/S152/S184 have different productivity estimates and task contexts; S154 distinguishes commits from releases. S194 reports limited quantitative validation in performance PRs, without independently reproducing them. S193/S195/S197/S198 share AIDev; do not add overlapping populations. S189–S191 and S203 support state-machine execution, isolated workers and verification; S204 motivates compact status rather than raw transcript polling. S221 describes exit 0 on failed inference in one version; require explicit terminal status and independent receipts. S183 highlights third-party extension supply-chain risk. These are method-level findings, not proof ECLIPSE implements or passes the controls.

### Office productivity
S214/S215 show strict office deliverable accuracy is challenging; S216–S219 show missing evidence, position sensitivity and multimodal retrieval gaps. S100/S101 document Gemini connected-app restrictions and plan distinctions; S089–S093/S114 report incomplete or intermittent document operations. S237 compares actual spreadsheet integrations but model/tool combinations differ and costs are absent. Evaluate full-document readback, provenance, precise edits, formulas, formatting, approved email/calendar operations and scheduling requirements separately. Free chat access does not establish connector entitlements. Keep confidential materials out of all tests.

### Workspace policy and transport
Pass 19 recorded official Nov 24 Workspace MCP/gwscli GA, phased rollout, Feb 1 2027 agent-access requirement and Apr 1 2027 scaled-tier billing enforcement (S224–S234). These time-sensitive terms must be freshly checked before any live implementation. Audit actual current API call paths and whether terms apply; do not declare current code noncompliant without inspection. Linux ARM64 support does not establish PRoot compatibility; S235/S236 report rollout gating. Use official interfaces when required, genuine approvals, least privilege, no bypasses, and policy-compliant retention/revocation handling. Offline synthetic fixtures; live operations only for authorized tasks consistent with terms, not dataset construction. Preserve durable receipt metadata only as permitted. No production cutover until validated.

Under recorded Standard Docs allowance (S230/S233), 5,000 units/day/project, 300 reads and 60 writes/minute/user/project; failures count. With 20% reserve, allocate at most 4,000 units/day including writes/retries; one read-only stream at 30s averages 2,880/day, two 5,760/day. Use measured shared counters and backoff; no fixed interval guarantee. Reset is midnight Pacific Time; verify limits and account tier before live use. No scaled-tier upgrade.

## Candidate shortlist
| Candidate | Disposition | Rationale / blocker |
|---|---|---|
| Existing Codex + OpenAI | A: baseline | Actual December allowance unknown; retain access until comparison |
| Codex CLI + Go DeepSeek Flash | B: primary trial | Minimal harness change; supported client/settings and telemetry require verification |
| Pi + same model/endpoint | C: primary trial | Lower overhead in selected experiments; exit/status and Android lifecycle must pass |
| OpenCode + same model/endpoint | D: primary trial | Native provider client comparison; overhead and recovery must pass |
| Direct DeepSeek API | Conditional fallback | Metered budget cap; privacy and policy verification; do not silently substitute in matched arms |
| Command Code / GLM / other coding models | Deferred alternative | Add only when primary arms fail or evidence warrants a separate experiment |
| Pi-Bolt / native builds | Exploratory | Verify source, build and permission provenance first |
| Free ChatGPT + Gemini | Separate productivity candidates | Actual access, tools, task quality and limits must be tested |
| Paid productivity plan | Deferred | Incremental benefits and real checkout price must justify spend |

No automatic enrollment, purchase, API key creation, fallback billing or production changes. Go coding-only restrictions apply; do not use coding allowance for unrelated productivity tasks. Recheck S001 (client compatibility, quotas, expiry of documented retention agreement Dec 31), S099 (December shared allowance with Instant exception), S100/S101, S224–S233 before activation. A product's announced terms are not validated operational behavior.

## Proposed economic policy
Post-migration ceiling $20/month all recurring required services, taxes and fees included. Candidate allocation: $10 coding, up to $5 authorized independent reasoning/API fallback, $5 reserve/productivity. Allocation flexible within ceiling; no implied entitlement or commitment. Trial overlap with existing subscription may exceed ceiling only with explicit approval. Prefer free baseline and offline checks first. Disable automatic top-ups and Extra Usage; measured preflight, quota reserve and hard per-task spending limits; block unknown/expensive model substitution. Report cash spent, list-price estimate, allowance consumed and human time separately. Include all failed attempts in cost per accepted task; if no acceptance, cost per accepted task is undefined and all spend is reported.

## Architecture boundary
Controller and BRIDGE own durable IDs, queue, leases, state transitions, receipt validation, diagnostics, budget and transport reconciliation. Worker performs scoped implementation in disposable workspace. Independent reviewer proposes evidence-backed corrections. Deterministic protected oracle owns acceptance; no worker modification of tests. Workspace adapter is an independent authorized capability; use explicit approval-wait state and fail closed on auth, revision or quota errors. No production access for worker by default. Compact status summaries rather than repeated transcript injection; bound context, logs, retries and process lifetimes. Never turn off integrity/security gates to compare guidance levels.

## Decision gates and unresolved work
Phase 3: actual call-path audit, official access/entitlements, credential and policy review, offline fixtures, resource ceilings, baseline identification. Phase 4: screen 16 maximum runs then matched 48 maximum full runs, 22/24 accepted candidate tasks and all critical checks, <=2x median paired time, safe resource behavior; no statistical equivalence claim. Phase 5: seven-day representative stability and 30-day cost/productivity validation, <=80% allowance per applicable window and <=$20 total. Phase 6–7: isolated integration, explicit approval, rollout and rollback only to a permitted configuration. Unknown account access, respondent independence, external study replication and target-device performance remain open. No controlled ECLIPSE benchmarks have been run.

Use [EVIDENCE-MATRIX.md](EVIDENCE-MATRIX.md) and [ROADMAP.md](ROADMAP.md) to turn each conclusion into a testable decision. Historical reports remain immutable snapshots; update this report only on meaningful milestones.
