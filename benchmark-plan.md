# Comparative benchmark plan

Use identical starting commits, isolated worktrees, equivalent tool permissions, hidden acceptance tests, and repeated runs where possible. Freeze provider/model/harness versions and record actual quota consumption.

| ID | Task |
|---|---|
| B01 | CLI navigation repair |
| B02 | Watcher state inconsistency |
| B03 | Document revision conflict |
| B04 | Browser memory retention |
| B05 | Persistent queue recovery |
| B06 | Independent diagnostic lane |
| B07 | Cross-provider transport recovery |
| B08 | Regression suite and deployment dry run |

Measure correctness, regressions, state integrity, human interventions, elapsed time, tool calls, token/cache statistics, quota consumption, peak memory, disk growth and recovery after interrupted sessions. Record incomplete outcomes as failures, not successful tasks.

Proposed gate: all mandatory integrity/security tests pass; at least 90% of benchmark trials succeed (repeat enough trials for this threshold to be meaningful); median completion time <= 2x measured baseline; projected monthly use <= 80% of current allowance; seven days of representative load with acceptable resource growth. Thresholds are provisional and may be revised before testing, not retrospectively to favor a candidate.
