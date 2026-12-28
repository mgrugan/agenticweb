# 1XBET PICKS

Football & NBA prediction guides and verifiable track record. Read-only MCP tools.

Hosted MCP server `https://1xbetpicks.com/api/v1/mcp`, listed in the official MCP registry as `com.1xbetpicks/1xbetpicks`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_articles** (`tools.n1xbetpicks_search_articles.search`): Search articles by keyword (title/body), optionally one locale (en zh ja th vi es ar fr sw id ko).
- **list_categories** (`tools.n1xbetpicks_list_categories.get`): List content categories, optionally filtered by locale.
- **site_health** (`tools.n1xbetpicks_site_health.get`): Site totals: contents/posts/pages/categories/media per locale.
- **verify_prediction_record** (`tools.n1xbetpicks_verify_prediction_record.get`): Verify one article/page against its daily on-chain anchor: proves the content (id, path, timestamps, body hash) existed in this exact form at anchor time. Returns status anchored_unchanged | changed_since_anchor | not_anchored, snapshot vs current hashes, Merkle root and Base tx hash.
- **settle_bet** (`tools.n1xbetpicks_settle_bet.get`): Settle a bet ticket (engine v1.2.2): five-state settlement (full-win|half-win|push|half-loss|full-loss), payout, profit, implied probability. Market handicap|totals|1x2|draw-no-bet|double-chance|parlay. Handicap line is the backed side line (negative gives, positive receives); quarter lines split into two half-tickets. Decimal odds only. Same maths as the human Bet Helper page /tools/bet-odds-calculator/. For parlay pass legs:[{odds,won,lost}].
- **query_ledger** (`tools.n1xbetpicks_query_ledger.search`): Query this site's own pre-registered betting ledger (same rows as /predictions/betting-results-and-data/). Filter by from/to dates (YYYY-MM-DD Beijing kickoff), pool tracked|directional|counterexample, market, team, settlement. Pools stay separate; directional rows carry no odds by design.
