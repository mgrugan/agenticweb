# Credit Guru

Card facts, ratings, best-of lists, bank bonuses, card hotel programs and guides from Credit Guru.

Hosted MCP server `https://creditguruhq.com/mcp`, listed in the official MCP registry as `com.creditguruhq/creditguru`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Credit Guru articles** (`travel.creditguru_search_articles.search`): Search Credit Guru guides and news on cards, points and miles, bank bonuses and credit scores. Returns summaries, links and available TL;DRs. Use card_rules first for card eligibility or ITIN questions.
- **List current offers** (`travel.creditguru_list_current_offers.get`): Bank account bonuses and card welcome offers Credit Guru checked in the last 30 days: reward, requirements, fees, deadline, the catch and the official source.
- **Find credit cards** (`travel.creditguru_find_cards.search`): Filter cards by type, annual fee, credit level and foreign fee. Returns issuer facts, ratings and review links, ordered by rating from highest to lowest.
- **Look up card rules** (`travel.creditguru_card_rules.get`): Check application eligibility, bonus eligibility, approval rules and ITIN options for applicants without an SSN. Filter verified rules by issuer or card slug. Coverage may be empty.
- **Recommend cards by category** (`travel.creditguru_recommend_cards.get`): Get ranked card recommendations by reward type, spending category, need or credit level. Choose a list from the input schema.
- **Card rankings (deprecated)** (`travel.creditguru_get_best_cards.get`): Deprecated alias for recommend_cards. Use recommend_cards for rankings by category or credit level.
