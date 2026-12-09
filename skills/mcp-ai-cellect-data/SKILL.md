# Cellect Data — US Real Estate Public Records

Free US real estate development data: multifamily permits, zoning envelopes & env screens (NJ live).

Hosted MCP server `https://www.cellect.ai/api/data/mcp`, listed in the official MCP registry as `ai.cellect/data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Live Real Estate Markets** (`data.data_list_markets.get`): List US states currently live on Cellect Data with coverage counts, available public record categories, and snapshot dates. Call this first to check which states are supported.
- **NJ Round 4 Affordable Housing Obligations** (`data.data_nj_round4_obligations.get`): New Jersey-specific: query Round 4 (2025–2035) present and prospective affordable housing obligations ranked against 2020+ multi-unit residential deliveries.
