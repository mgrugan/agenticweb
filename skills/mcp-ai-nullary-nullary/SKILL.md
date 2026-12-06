# ai.nullary/nullary

Negative results intelligence for drug discovery — query measured failures via MCP.

Hosted MCP server `https://mcp.nullary.ai/mcp`, listed in the official MCP registry as `ai.nullary/nullary`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search inactive compounds** (`tools.nullary_search_inactive_compounds.search`): Inactive small-molecule compound-target pairs.
- **Search admet failures** (`tools.nullary_search_admet_failures.search`): Small-molecule ADMET failures.
- **Search failed guides** (`tools.nullary_search_failed_guides.search`): Failed/ineffective CRISPR guides.
- **Search failed essentiality screens** (`tools.nullary_search_failed_essentiality_s.search`): Non-dependency / failed essentiality screens.
- **Search ancestry specific failures** (`tools.nullary_search_ancestry_specific_fai.search`): Ancestry-specific CRISPR failures.
