# FilingPulse by Hire Thomas | SEC Form D and 8-K

Search SEC Form D private offerings and 8-K executive changes, agreements and acquisitions.

Hosted MCP server `https://filingpulse.netlify.app/mcp`, listed in the official MCP registry as `app.netlify.filingpulse/sec-filings`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_form_d_fundings** (`search.sec_filings_search_form_d_fundings.search`): Find recent SEC Form D private placements. Total offering is a target, not proceeds. Check totalAmountSold and cite sourceUrl. Public evaluation returns up to 10.
- **search_8k_material_events** (`search.sec_filings_search_8k_material_events.search`): Find SEC 8-K filings tagged for directors, officers or pay (5.02), material agreements (1.01) or acquisitions or dispositions (2.01). Check original documents.
