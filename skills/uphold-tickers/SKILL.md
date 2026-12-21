# Uphold Tickers

Live bid and ask for currency pairs, precious metals and crypto against the US dollar from the US-based Uphold platform.

- **Category:** finance
- **Website:** https://uphold.com/en/developer/api/documentation/
- **API:** https://api.uphold.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Bid and ask for a pair

`finance.uphold_tickers_quotes.get` · `GET /v0/ticker/{pair}` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"EURUSD"` |

Example:

```json
{
  "action": "finance.uphold_tickers_quotes.get",
  "inputs": {
    "pair": "EURUSD"
  }
}
```

## Site map

Crawled 3 page(s) on https://uphold.com.

