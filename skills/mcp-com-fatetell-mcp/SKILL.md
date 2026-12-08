# FateTell BaZi MCP

Hosted remote MCP server for BaZi (Four Pillars) charts and the Chinese almanac. No install.

Hosted MCP server `https://mcp.fatetell.com/mcp`, listed in the official MCP registry as `com.fatetell/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get almanac** (`tools.mcp_get_almanac.get`): Return the Chinese almanac for one to 31 consecutive days: Gregorian and lunar dates, solar terms, and the year, month and day pillars. The month pillar is given for both hemispheres. Use for questions like "What is today's day pillar?", "When is the next solar term?", or to get the stems and branches of upcoming days or months for date selection. Not for a person's chart or days: use get_saved_chart or cast_bazi_chart for a chart, get_daily_fortune or get_chart_calendar for a saved chart's days. Not for Western astrology. Deterministic; no personal data involved.
