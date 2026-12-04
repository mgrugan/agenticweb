# dYdX Perpetuals Data

Market data from the dYdX decentralised perpetual futures exchange: prices, open interest, funding rates, candles and order books.

- **Category:** finance
- **Website:** https://docs.dydx.xyz/indexer-client/http
- **API:** https://indexer.dydx.trade
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Oracle price, 24-hour volume, open interest and next funding rate for a market

`finance.dydx_perpetuals_derivatives.list` · `GET /v4/perpetualMarkets` · passed 3/3 live tests, ~237 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ticker` | no | string |  |

Example:

```json
{
  "action": "finance.dydx_perpetuals_derivatives.list",
  "inputs": {}
}
```

### Recent funding rates for a market

`finance.dydx_perpetuals_derivatives.get` · `GET /v4/historicalFunding/{ticker}` · passed 3/3 live tests, ~229 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ticker` | yes | string | `"BTC-USD"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.dydx_perpetuals_derivatives.get",
  "inputs": {
    "ticker": "BTC-USD",
    "limit": 5
  }
}
```

### Order book for a market

`finance.dydx_perpetuals_derivatives2.get` · `GET /v4/orderbooks/perpetualMarket/{ticker}` · passed 3/3 live tests, ~349 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ticker` | yes | string | `"BTC-USD"` |

Example:

```json
{
  "action": "finance.dydx_perpetuals_derivatives2.get",
  "inputs": {
    "ticker": "BTC-USD"
  }
}
```

### Price candles for a market

`finance.dydx_perpetuals_derivatives3.get` · `GET /v4/candles/perpetualMarkets/{ticker}` · passed 3/3 live tests, ~210 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ticker` | yes | string | `"BTC-USD"` |
| `resolution` | yes | string | `"1DAY"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.dydx_perpetuals_derivatives3.get",
  "inputs": {
    "ticker": "BTC-USD",
    "resolution": "1DAY",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.dydx.xyz.
Publishes llms.txt.

