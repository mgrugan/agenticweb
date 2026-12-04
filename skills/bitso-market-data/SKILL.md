# Bitso Market Data

Live cryptocurrency prices in Mexican pesos and other Latin American currencies from the Bitso exchange.

- **Category:** finance
- **Website:** https://docs.bitso.com/bitso-api/docs/ticker
- **API:** https://api.bitso.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of available books and their trading rules

`finance.bitso_market_data_market.list` · `GET /v3/available_books/` · passed 3/3 live tests, ~60 ms

Example:

```json
{
  "action": "finance.bitso_market_data_market.list",
  "inputs": {}
}
```

### Last price, bid, ask and 24-hour statistics for a book

`finance.bitso_market_data_market.get` · `GET /v3/ticker/` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `book` | yes | string | `"btc_mxn"` |

Example:

```json
{
  "action": "finance.bitso_market_data_market.get",
  "inputs": {
    "book": "btc_mxn"
  }
}
```

### Order book for a book

`finance.bitso_market_data_market2.get` · `GET /v3/order_book/` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `book` | yes | string | `"btc_mxn"` |

Example:

```json
{
  "action": "finance.bitso_market_data_market2.get",
  "inputs": {
    "book": "btc_mxn"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.bitso.com.
Publishes llms.txt.

