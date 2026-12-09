# Gate.io Market Data

Live cryptocurrency market data from the Gate.io exchange: spot tickers, candles, order books and perpetual contract details.

- **Category:** finance
- **Website:** https://www.gate.io/docs/developers/apiv4/en/
- **API:** https://api.gateio.ws
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Last price and 24-hour statistics for a pair

`finance.gateio_market_data_market.list` · `GET /api/v4/spot/tickers` · passed 3/3 live tests, ~224 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency_pair` | yes | string | `"BTC_USDT"` |

Example:

```json
{
  "action": "finance.gateio_market_data_market.list",
  "inputs": {
    "currency_pair": "BTC_USDT"
  }
}
```

### Price candles for a pair

`finance.gateio_market_data_market2.list` · `GET /api/v4/spot/candlesticks` · passed 3/3 live tests, ~263 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency_pair` | yes | string | `"BTC_USDT"` |
| `interval` | no | string |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.gateio_market_data_market2.list",
  "inputs": {
    "currency_pair": "BTC_USDT",
    "limit": 5
  }
}
```

### Order book for a pair

`finance.gateio_market_data_market.get` · `GET /api/v4/spot/order_book` · passed 3/3 live tests, ~226 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency_pair` | yes | string | `"BTC_USDT"` |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "finance.gateio_market_data_market.get",
  "inputs": {
    "currency_pair": "BTC_USDT",
    "limit": 10
  }
}
```

### Mark price, funding rate and rules of a USDT perpetual contract

`finance.gateio_market_data_derivatives.get` · `GET /api/v4/futures/usdt/contracts/{contract}` · passed 3/3 live tests, ~201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `contract` | yes | string | `"BTC_USDT"` |

Example:

```json
{
  "action": "finance.gateio_market_data_derivatives.get",
  "inputs": {
    "contract": "BTC_USDT"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.gate.io.

