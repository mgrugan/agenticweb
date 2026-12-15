# TickerTick Stock News

Latest news stories, SEC filing notices and press releases for a US stock ticker, gathered from thousands of sources.

- **Category:** finance
- **Website:** https://github.com/hczhu/TickerTick-API
- **API:** https://api.tickertick.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest stories for a ticker

`finance.us_tickertick_stock_news.search` · `GET /feed` · passed 3/3 live tests, ~943 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"tt:aapl"` |
| `n` | yes | integer | `3` |

Example:

```json
{
  "action": "finance.us_tickertick_stock_news.search",
  "inputs": {
    "q": "tt:aapl",
    "n": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

