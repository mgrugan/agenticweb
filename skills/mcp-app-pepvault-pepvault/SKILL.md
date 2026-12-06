# PepVault

Peptide reference: compounds, study dose ranges, vial math, research summaries, glossary.

Hosted MCP server `https://pepvault.app/mcp`, listed in the official MCP registry as `app.pepvault/pepvault`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search PepVault** (`tools.pepvault_search_pepvault.search`): Search PepVault's peptide library, dose guides, vial charts, study summaries, comparisons, glossary and guides. For questions that don't name one compound or term. Returns up to 8 pages with title, URL, type and description.
- **Define a peptide term** (`tools.pepvault_define_term.get`): Get the glossary entry for a peptide or dosing term (half-life, bacteriostatic water, U-100 syringe, titration): what the word means.
