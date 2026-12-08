# DIA Asset Quotations

Current US dollar price, previous-day price and volume for a crypto asset from the open DIA oracle.

- **Category:** finance
- **Website:** https://docs.diadata.org/
- **API:** https://api.diadata.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### USD quotation for a symbol

`finance.diadata_quotations_crypto.get` · `GET /v1/quotation/{symbol}` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC"` |

Example:

```json
{
  "action": "finance.diadata_quotations_crypto.get",
  "inputs": {
    "symbol": "BTC"
  }
}
```

## Site map

Crawled 0 page(s) on https://docs.diadata.org.

