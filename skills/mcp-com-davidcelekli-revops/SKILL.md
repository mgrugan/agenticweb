# RevOps calculators and simulations

RevOps calculators, seeded simulations and a health check, on the RevOps wiki's formulas.

Hosted MCP server `https://davidcelekli.com/mcp/revops`, listed in the official MCP registry as `com.davidcelekli/revops`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ARR bridge** (`tools.revops_calc_arr_bridge.get`): Walk ARR from the start to the end of a period (new, expansion, resurrected, contraction, churn) and get net new ARR, the growth rate and the SaaS quick ratio, with wiki benchmarks.
- **Rule of 40** (`tools.revops_calc_rule_of_40.get`): Growth rate plus profit margin, over the same 12 months, compared with the rule's 40 and the wiki's survey median.
- **Sales velocity** (`tools.revops_calc_sales_velocity.get`): Revenue the pipeline produces per day: (qualified opportunities × win rate × average deal size) ÷ average sales cycle in days.
- **Estimate a win rate with uncertainty (Bayesian)** (`tools.revops_estimate_win_rate.get`): Bayesian estimate of a win rate from won and lost counts: the posterior mean and a credible interval, and optionally the chance that one segment's or rep's win rate beats another's. Exact (no random draws). Small samples get honest, wide intervals.
