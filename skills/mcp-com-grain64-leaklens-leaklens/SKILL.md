# Leaklens: benchmark leakage checks

Check SWE-bench Verified/Lite tasks for leaked fixes: tier, quote, fix-commit date. Free, no key.

Hosted MCP server `https://leaklens.grain64.com/mcp`, listed in the official MCP registry as `com.grain64.leaklens/leaklens`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Summarise a benchmark's leakage** (`tools.leaklens_benchmark_leakage_summary.get`): How leaky is a coding benchmark? Returns the share of tasks flagged for a stated or copied fix, the count per tier, the precision of the flagged count against hand labels with its interval (handLabels), the narrower model-read check per tier (precision, not a leak label), and a ready-to-cite string. Optionally lists the flagged tasks of one repo (flaggedTasks, the headline's rule: Tier A where both checks agreed, plus Tier C) and the tasks flagged but counted apart (notCountedTasks: Tier B, Tier A settled by a third check), so you can drop them from a run. asOf is an ISO date; the display date
