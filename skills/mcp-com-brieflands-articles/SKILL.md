# Brieflands

Search, read and cite Brieflands journal articles, and screen reference lists for retractions.

Hosted MCP server `https://brieflands.com/mcp`, listed in the official MCP registry as `com.brieflands/articles`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search articles** (`search.articles_search.search`): Search the articles published in Brieflands journals by topic, keywords, author name or DOI. Returns the 10 most relevant articles, each with its url, journal, publication date, DOI, authors, license, recommended citation and editorial notices (retractions, corrections, expressions of concern). Call fetch with a result id for the abstract and full metadata.
- **Search articles with filters** (`search.articles_search_articles.search`): Search Brieflands articles with filters: one journal (ids from list_journals), a publication-date range, and sorting by relevance, newest or oldest. Omit query to list the latest articles. Returns the total number of matches and up to 25 results per call, in the same shape as search. Relevance favours recent articles with an abstract and a DOI. To page through every match, pass next_cursor back as cursor until it is null.
- **List journals** (`search.articles_list_journals.get`): List the Brieflands journals with their ids (the journal filter of search_articles), titles, NLM title abbreviations, ISSNs, subjects, descriptions and urls.
