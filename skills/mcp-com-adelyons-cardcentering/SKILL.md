# Card Centering Calculator (Card Grade Binder)

Trading card centering vs PSA, BGS, CGC, SGC and TAG limits: what grade 58/42 allows, with sources.

Hosted MCP server `https://mcp.adelyons.com/cardcentering/mcp`, listed in the official MCP registry as `com.adelyons/cardcentering`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Grading centering limits** (`tools.cardcentering_centering_limits.get`): The published centering limits of PSA, BGS (Beckett), CGC, SGC and TAG for each grade (front and back, e.g. PSA 10 = 55/45 front, 75/25 back), with the page each was read from and the date, and the graders' own caveats (leeway, Black Label, TCG vs sports backs). Give a grader and/or a grade to narrow it; card_type tcg uses TAG's TCG back limits. No prices.
