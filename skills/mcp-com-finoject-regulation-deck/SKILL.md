# finoject Financial Regulation Deck

Japanese financial laws with delegated provisions, FSA guidelines, fintech glossary and site search.

Hosted MCP server `https://www.finoject.com/mcp/`, listed in the official MCP registry as `com.finoject/regulation-deck`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **法令一覧 / List Laws** (`search.regulation_deck_list_laws.get`): 収録法令・指針の一覧(既定は主要86件、include_referenced=trueで全195件)。条文検索はsearch_articles / List covered laws (86 or 195). Use search_articles to search text.
- **条文検索 / Search Articles** (`search.regulation_deck_search_articles.search`): 条文検索はこれを最初に使う(自然文・数値・略称・英語・引用)。用語はsearch_glossary / Primary statute search. Use search_glossary for terms, search_site for web pages.
- **改正差分 / Recent Amendments** (`search.regulation_deck_get_recent_amendments.get`): 前回収録版との改正差分(主要86件のみ)。現行文はget_article / Diffs between editions, 86 core documents only. Use get_article for current text.
- **用語検索 / Search Glossary** (`search.regulation_deck_search_glossary.search`): 約5,000語の用語集を検索。条文はsearch_articles / Search terms. Use get_glossary_term for the full entry, search_articles for statutes.
- **規制動向 / Regulatory Updates** (`search.regulation_deck_search_regulatory_updates.search`): 週報が解説した国内外の規制動向を検索。当局の新着はlist_new_publications / Search curated briefs. Use list_new_publications for raw notices.
