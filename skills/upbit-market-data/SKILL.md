# Upbit Market Data

Live cryptocurrency prices in Korean won from Upbit, South Korea's largest exchange: tickers, daily candles and order books.

- **Category:** finance
- **Website:** https://global-docs.upbit.com/reference/tickers
- **API:** https://api.upbit.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of all markets

`finance.upbit_market_data_market.get` · `GET /v1/market/all` · passed 3/3 live tests, ~303 ms

Example:

```json
{
  "action": "finance.upbit_market_data_market.get",
  "inputs": {}
}
```

### Current price and daily statistics for markets

`finance.upbit_market_data_market2.get` · `GET /v1/ticker` · passed 3/3 live tests, ~438 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `markets` | yes | string | `"KRW-BTC"` |

Example:

```json
{
  "action": "finance.upbit_market_data_market2.get",
  "inputs": {
    "markets": "KRW-BTC"
  }
}
```

### Daily price candles for a market

`finance.upbit_market_data_market.list` · `GET /v1/candles/days` · passed 3/3 live tests, ~451 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `market` | yes | string | `"KRW-BTC"` |
| `count` | no | integer | `5` |

Example:

```json
{
  "action": "finance.upbit_market_data_market.list",
  "inputs": {
    "market": "KRW-BTC",
    "count": 5
  }
}
```

### Order book for markets

`finance.upbit_market_data_market3.get` · `GET /v1/orderbook` · passed 3/3 live tests, ~433 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `markets` | yes | string | `"KRW-BTC"` |

Example:

```json
{
  "action": "finance.upbit_market_data_market3.get",
  "inputs": {
    "markets": "KRW-BTC"
  }
}
```

## Site map

Crawled 3 page(s) on https://global-docs.upbit.com.
Forms found: 2 (0 search).
Publishes llms.txt.

