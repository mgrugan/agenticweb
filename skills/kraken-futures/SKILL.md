# Kraken Futures Market Data

Live market data from Kraken's futures venue: prices, funding rates and open interest for every perpetual and dated future, plus order books.

- **Category:** finance
- **Website:** https://docs.kraken.com/api/docs/futures-api/trading/get-tickers
- **API:** https://futures.kraken.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Prices, funding and open interest for all contracts

`finance.kraken_futures_derivatives.list` · `GET /derivatives/api/v3/tickers` · passed 3/3 live tests, ~162 ms

Example:

```json
{
  "action": "finance.kraken_futures_derivatives.list",
  "inputs": {}
}
```

### Price, funding and open interest for one contract

`finance.kraken_futures_derivatives.get` · `GET /derivatives/api/v3/tickers/{symbol}` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"PF_XBTUSD"` |

Example:

```json
{
  "action": "finance.kraken_futures_derivatives.get",
  "inputs": {
    "symbol": "PF_XBTUSD"
  }
}
```

### Order book for a contract

`finance.kraken_futures_derivatives2.get` · `GET /derivatives/api/v3/orderbook` · passed 3/3 live tests, ~222 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"PF_XBTUSD"` |

Example:

```json
{
  "action": "finance.kraken_futures_derivatives2.get",
  "inputs": {
    "symbol": "PF_XBTUSD"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.kraken.com.
Publishes llms.txt.

