# CoverHK

Hong Kong insurance and MPF reference (VHIS, life, savings, MPF funds); book a consultation.

Hosted MCP server `https://coverhk.com/mcp`, listed in the official MCP registry as `com.coverhk/coverhk`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search CoverHK** (`media.coverhk_search_coverhk.search`): Search CoverHK's published Hong Kong insurance and MPF records (plans, clauses, premiums where published, MPF fund fees, guides, comparisons, glossary). Returns up to 5 self-contained records, each with its coverhk.com URL and source dates.
- **List plans in a category** (`media.coverhk_list_plans.get`): List every published plan or MPF scheme in one category with its insurer, headline figures, URL and lastVerified date. Categories: vhis, medical, critical-illness, life, savings, annuity, ilas, mpf.
- **Get consultation times** (`media.coverhk_get_consultation_slots.get`): Open times for a one-hour, in-person consultation in Hong Kong with a CoverHK consultant, in Hong Kong time (HKT). Returns a spread of up to 6 times across the next two weeks, or the times on one date.
