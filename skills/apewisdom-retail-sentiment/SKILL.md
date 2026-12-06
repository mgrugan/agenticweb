# ApeWisdom Retail Investor Sentiment

Which stocks and cryptocurrencies retail investors are talking about most on Reddit and other forums right now: mention counts, upvotes and rank changes over 24 hours.

- **Category:** finance
- **Website:** https://apewisdom.io/api/
- **API:** https://apewisdom.io
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Most-mentioned tickers with mentions, upvotes and rank

`finance.apewisdom_retail_sen_sentiment.get` · `GET /api/v1.0/filter/{filter}/page/{page}` · passed 3/3 live tests, ~180 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `filter` | yes | string | `"all-stocks"` |
| `page` | yes | integer | `1` |

Example:

```json
{
  "action": "finance.apewisdom_retail_sen_sentiment.get",
  "inputs": {
    "filter": "all-stocks",
    "page": 1
  }
}
```

## Site map

Crawled 3 page(s) on https://apewisdom.io.
Forms found: 3 (0 search).

