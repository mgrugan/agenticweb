# Conference Partner

Academic conference & journal CFP deadlines, CCF/ICORE/QUALIS rankings, acceptance rates.

Hosted MCP server `https://www.myhuiban.com/mcp`, listed in the official MCP registry as `com.myhuiban.www/conference-partner`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_conferences** (`tools.conference_partner_search_conferences.search`): Search academic conferences. Every parameter is optional — combine any of keyword, CCF/CORE/QUALIS rank, research field and submission/conference date ranges. Filter-only queries work fine (e.g. field=ai plus a submission-deadline window, no keyword). Returns a paginated list.
- **search_journals** (`tools.conference_partner_search_journals.search`): Search academic journals. Every parameter is optional — combine any of keyword, CCF rank, research field and ISSN. Returns a paginated list.
- **list_conferences** (`tools.conference_partner_list_conferences.get`): Browse conference lists and rankings (open CFPs, ranked venues with a call open now, popularity, most competitive, etc.), paginated. No keyword filtering — use search_conferences for that.
- **list_journals** (`tools.conference_partner_list_journals.get`): Browse journal lists and rankings (special-issue CFPs, CCF, highest impact factor, popularity, all), paginated. No keyword filtering — use search_journals for that.
- **get_statistics** (`tools.conference_partner_get_statistics.get`): Site-level public statistics: conference/journal totals, how many conferences have an open call for papers, upcoming deadlines by month, open CFPs by CCF / ICORE / QUALIS tier, conference country and research-field distributions, journal impact-factor, CCF-tier, publisher and research-field distributions. Research-field keys are the same slugs the search tools accept in their field parameter.
