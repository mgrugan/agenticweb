# Swissquote Public Quotes

Live bid/ask quotes for forex pairs and precious metals against the US dollar, by account profile.

- **Category:** finance
- **Website:** https://www.swissquote.com/
- **API:** https://forex-data-feed.swissquote.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Bid/ask quotes for an instrument

`finance.swissquote_public_qu_quotes.get` · `GET /public-quotes/bboquotes/instrument/{base}/{quote}` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base` | yes | string | `"XAU"` |
| `quote` | yes | string | `"USD"` |

Example:

```json
{
  "action": "finance.swissquote_public_qu_quotes.get",
  "inputs": {
    "base": "XAU",
    "quote": "USD"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.swissquote.com.

