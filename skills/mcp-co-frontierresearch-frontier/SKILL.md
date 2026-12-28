# Frontier: research impact & USCIS citation benchmarks

Independent citation, h-index & FWCI checks for EB-1A/O-1A/NIW evidence; scored research papers.

Hosted MCP server `https://frontierresearch.co/api/mcp`, listed in the official MCP registry as `co.frontierresearch/frontier`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search scored breakthroughs** (`search.frontier_search_breakthroughs.search`): Search Frontier's evidence-scored index of new research from the top scientific journals. Matches the query against titles, plain-language summaries, authors and topics, optionally within one field, and returns the matching entries ranked by Frontier Score (or newest paper first), each with its summary, score, Frontier URL and DOI. Leave the query empty to browse a field.
- **Latest scored breakthroughs** (`search.frontier_latest_breakthroughs.get`): What Frontier added most recently: the entries listed in the last N days (the index adds a few new papers from the top journals every day), newest first, optionally within one field.
- **Fields in the index** (`search.frontier_list_fields.get`): The research fields Frontier covers, with how many entries each holds and its median Frontier Score.
- **How the Frontier Score works** (`search.frontier_explain_frontier_score.get`): The Frontier Score method: its three pillars and what each measures, recency, the integrity rule, tiers and confidence.
- **Check a researcher's record** (`search.frontier_check_researcher.search`): Reads a researcher's whole publication record from OpenAlex (and their public ORCID record): how many papers, total citations, mean and median field-weighted citation impact (FWCI, where 1.0 is the world average), h-index, papers in their field's top 10% and top 1%, any retracted paper, and their highest-impact papers. Give an ORCID iD or an OpenAlex author id; a name returns the matching profiles to choose from.
