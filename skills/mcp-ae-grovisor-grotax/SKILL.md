# groTAX by Grovisor

UAE Corporate Tax: CT computation, SBR, penalties, free zone test, TP and health-check.

Hosted MCP server `https://mcp.grovisor.ae/`, listed in the official MCP registry as `ae.grovisor/grotax`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **groTAX: compute UAE Corporate Tax** (`tools.grotax_grotax_compute_ct.get`): Estimate UAE Corporate Tax using the Grovisor computation (rows A–K): AED 375,000 0% band then 9%, 50% entertainment add-back, interest cap (higher of AED 12m or 30% of adjusted EBITDA), 75% loss relief, Small Business Relief, simplified QFZP and WHT/FTC credits. Only accountingProfit is required; pass revenue to test SBR. Returns a markdown table plus structured rows. Indicative, not tax advice.
- **groTAX: list health-check questions** (`tools.grotax_grotax_list_health_questions.get`): List the groTAX health-check questions with their answer keys and allowed values, including which questions only apply after others (dependsOn). Use before grotax_health_check.
- **groTAX: transfer pricing documentation check** (`tools.grotax_grotax_tp_thresholds.get`): Check which UAE transfer pricing documents apply: TP Disclosure Form (related-party transactions > AED 40m with a category > AED 4m, or connected-person payments > AED 0.5m), Local File + Master File (revenue > AED 200m or MNE group).
- **groTAX: Small Business Relief, elected vs not** (`tools.grotax_grotax_compare_sbr.get`): Compute the same facts with and without Small Business Relief (revenue ≤ AED 3m, periods ending by 31 Dec 2029). Shows tax payable and what carries forward each way: in an SBR year a tax loss and disallowed interest are forfeited. Takes the same inputs as grotax_compute_ct (sbrElect is ignored).
- **groTAX: thresholds and sources** (`tools.grotax_grotax_get_rules.get`): List every rate and threshold groTAX uses, with its legal source and whether it still needs verification (verify: true).
