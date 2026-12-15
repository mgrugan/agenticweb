# KDP CoverFix & Amazon Ads Bulk-Sheet MCP

Amazon KDP cover PDF spine/bleed validator and compliant Amazon Ads Bulksheets 2.0 optimizer.

Hosted MCP server `https://coverfix.agentcartfix.com/mcp`, listed in the official MCP registry as `com.agentcartfix/kdp-cover-preflight`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate KDP paperback cover dimensions** (`tools.kdp_cover_preflight_calculate_kdp_cover_dimensio.get`): Exact KDP paperback full-wrap cover size: spine = pages x paper thickness, width = 2 x trim + spine + 0.25 in bleed, height = trim + 0.25 in. Returns inches, mm, points, guides and an SVG template.
