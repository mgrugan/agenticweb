# FindPrint Website Intelligence Tools

Free public website checks: SEO, accessibility, mobile, privacy, security headers, comparisons.

Hosted MCP server `https://findprint.app/agent/mcp`, listed in the official MCP registry as `app.findprint/market-coverage`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get market coverage** (`tools.market_coverage_get_market_coverage.get`): Read public market codes and jurisdiction reference counts.
- **Read regulatory references** (`tools.market_coverage_get_regulatory_intelligence.get`): Get the public Australian regulatory source summary for human review. General information only.
- **Check measured mobile overflow** (`tools.market_coverage_check_mobile_layout.get`): Compare supplied viewport and document widths in CSS pixels. Does not open a browser or identify the overflowing element.
- **Compare performance measurements** (`tools.market_coverage_compare_performance.get`): Compare two supplied readings for one metric, one device class and one measurement method. Values are milliseconds except unitless CLS. Lower is better; repeated samples are needed for a trend.
- **Review supplied cookie attributes** (`tools.market_coverage_assess_cookie_security.get`): Review Secure, HttpOnly and SameSite as supplied flags. Do not send cookie values or names. Does not infer consent, behaviour or legal compliance.
