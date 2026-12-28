# Bitfinex Market Data

Live cryptocurrency market data from the Bitfinex exchange: tickers, price candles and order books.

- **Category:** finance
- **Website:** https://docs.bitfinex.com/reference/rest-public-ticker
- **API:** https://api-pub.bitfinex.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Bid, ask, last price, daily change and volume for a pair

`finance.bitfinex_market_data_market.get` · `GET /v2/ticker/{symbol}` · passed 3/3 live tests, ~80 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"tBTCUSD"` |

Example:

```json
{
  "action": "finance.bitfinex_market_data_market.get",
  "inputs": {
    "symbol": "tBTCUSD"
  }
}
```

### Tickers for several pairs at once

`finance.bitfinex_market_data_market.list` · `GET /v2/tickers` · passed 3/3 live tests, ~160 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbols` | yes | string | `"tBTCUSD,tETHUSD"` |

Example:

```json
{
  "action": "finance.bitfinex_market_data_market.list",
  "inputs": {
    "symbols": "tBTCUSD,tETHUSD"
  }
}
```

### Order book for a pair

`finance.bitfinex_market_data_market2.get` · `GET /v2/book/{symbol}/P0` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"tBTCUSD"` |
| `len` | no | integer |  |

Example:

```json
{
  "action": "finance.bitfinex_market_data_market2.get",
  "inputs": {
    "symbol": "tBTCUSD"
  }
}
```

### Price candles for a pair

`finance.bitfinex_market_data_market3.get` · `GET /v2/candles/trade:{timeframe}:{symbol}/hist` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `timeframe` | yes | string | `"1D"` |
| `symbol` | yes | string | `"tBTCUSD"` |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "finance.bitfinex_market_data_market3.get",
  "inputs": {
    "timeframe": "1D",
    "symbol": "tBTCUSD",
    "limit": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.bitfinex.com.
Forms found: 1 (0 search).
Publishes llms.txt.

