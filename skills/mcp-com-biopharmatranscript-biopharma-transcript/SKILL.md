# Biopharma Transcript

Biotech catalysts from SEC filings: FDA action dates, readouts, pipelines, cash runway and deals.

Hosted MCP server `https://biopharmatranscript.com/mcp`, listed in the official MCP registry as `com.biopharmatranscript/biopharma-transcript`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search companies** (`tools.biopharma_transcript_search.search`): Find a Nasdaq- or NYSE-listed life-science company by name or ticker. Returns up to 10 matches, each with a path for get_company.
- **Upcoming FDA action dates** (`tools.biopharma_transcript_list_fda_action_dates.get`): Upcoming FDA action (PDUFA) dates disclosed by listed companies, soonest first, each with the drug, the event and the filing sentence that states the date.
- **Phase 3 readouts still due this year** (`tools.biopharma_transcript_list_phase3_readouts.get`): Phase 3 or registrational readouts that listed companies still guide to before the end of this year, with each company's latest timing statement and its source, plus those already reported or moved.
- **Licensing and collaboration deals** (`tools.biopharma_transcript_list_licensing_deals.get`): Licensing and collaboration deals announced by listed life-science companies in the last twelve months, newest first, with upfront, equity and milestone payments in $ millions as each filing states them.
- **Companies by stage or area** (`tools.biopharma_transcript_list_companies.get`): Listed life-science companies, largest first, optionally only those whose lead program is at a given stage or in a given therapeutic area. Each row has the lead program and indication.
