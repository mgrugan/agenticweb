# Annlex Citation Check

Checks U.S. court citations, case names, courts and quotations against the Annlex case-law corpus.

Hosted MCP server `https://annlex.com/mcp`, listed in the official MCP registry as `com.annlex/citations`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cases** (`tools.citations_search_cases.search`): Searches the Annlex corpus of American court opinions for cases on a point and returns them in Annlex's ranking order, with no scores: rank, cluster ID, case name, court, date, Bluebook citation, how many opinions cite the case, and opinion_lens_url, its page on annlex.com. Filters: from_year, to_year. status is ok or no_results. Semantic results are nearest matches by meaning and are returned for any query, even an off-topic one; a result is not confirmed to be on point, and nothing in the result says what a case holds or whether it is good law. check_citation verifies a case and quotations f
