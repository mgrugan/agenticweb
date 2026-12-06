# bitbank Japan Markets

bitbank, a Japanese crypto exchange: prices in yen, order books and recent trades.

- **Category:** finance
- **Website:** https://github.com/bitbankinc/bitbank-api-docs/blob/master/public-api.md
- **API:** https://public.bitbank.cc
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest price of every pair quoted in yen

`finance.bitbank_japan_market_prices.get` · `GET /tickers_jpy` · passed 3/3 live tests, ~373 ms

Example:

```json
{
  "action": "finance.bitbank_japan_market_prices.get",
  "inputs": {}
}
```

### Latest price, bid, ask, daily high, low and volume

`finance.bitbank_japan_market_prices2.get` · `GET /{pair}/ticker` · passed 3/3 live tests, ~368 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"btc_jpy"` |

Example:

```json
{
  "action": "finance.bitbank_japan_market_prices2.get",
  "inputs": {
    "pair": "btc_jpy"
  }
}
```

### Most recent trades

`finance.bitbank_japan_market_trades.get` · `GET /{pair}/transactions` · passed 3/3 live tests, ~368 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"btc_jpy"` |

Example:

```json
{
  "action": "finance.bitbank_japan_market_trades.get",
  "inputs": {
    "pair": "btc_jpy"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

