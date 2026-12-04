# FRTracker — Federal Regulatory Research

Source-linked US federal regulations: CFR provision history, obligations, rules, comments.

Hosted MCP server `https://frtracker.app/mcp`, listed in the official MCP registry as `app.frtracker/regulatory-research`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recent Cfr Changes** (`tools.regulatory_research_recent_cfr_changes.get`): Most recent detected changes to CFR text (title, part, name, dates), newest first. No API key required.
- **Get Stats** (`tools.regulatory_research_get_stats.get`): Aggregate corpus statistics: documents, obligations, pairs, agencies, coverage dates. No API key required.
