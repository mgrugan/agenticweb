# EpoxyFloorInstallationCost.com Estimator & Quote Evaluator

Read-only 150-metro CSI epoxy floor cost calculator, DIY kit takeoff, and contractor quote auditor.

Hosted MCP server `https://epoxyfloorinstallationcost.com/api/mcp`, listed in the official MCP registry as `com.epoxyfloorinstallationcost/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate Epoxy Floor Installation Cost** (`tools.mcp_estimate_epoxy_floor_cost.get`): Compute deterministic CSI Division 09 67 23 turnkey pro epoxy/polyaspartic/metallic floor installation cost, local metro Fair Band, crew mobilization floor, and optional 1,604-rule DIY kit shopping list across 150 US metros.
- **Evaluate Contractor Epoxy Quote** (`tools.mcp_evaluate_epoxy_quote.get`): Deterministically benchmark structured fields extracted from a contractor epoxy/concrete coating quote against the local metro Fair Band and 8-point scope readiness rubric (CSP-2/3 diamond grind, moisture vapor barrier, deposit cap, warranty, resin spec). Extract numbers and scope flags from the quote first, then pass structured fields here.
