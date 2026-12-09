# Coinbase Exchange Market Data

Live market data from the Coinbase Exchange trading venue: last trade, 24-hour statistics, order book and price candles for each trading pair.

- **Category:** finance
- **Website:** https://docs.cdp.coinbase.com/exchange/reference/exchangerestapi_getproductticker
- **API:** https://api.exchange.coinbase.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Last trade, best bid and ask for a pair

`finance.coinbase_exchange_market.get` · `GET /products/{product}/ticker` · passed 3/3 live tests, ~20 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `product` | yes | string | `"BTC-USD"` |

Example:

```json
{
  "action": "finance.coinbase_exchange_market.get",
  "inputs": {
    "product": "BTC-USD"
  }
}
```

### 24-hour and 30-day statistics for a pair

`finance.coinbase_exchange_market2.get` · `GET /products/{product}/stats` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `product` | yes | string | `"BTC-USD"` |

Example:

```json
{
  "action": "finance.coinbase_exchange_market2.get",
  "inputs": {
    "product": "BTC-USD"
  }
}
```

### Price candles (time, low, high, open, close, volume)

`finance.coinbase_exchange_market3.get` · `GET /products/{product}/candles` · passed 3/3 live tests, ~53 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `product` | yes | string | `"BTC-USD"` |
| `granularity` | no | integer |  |

Example:

```json
{
  "action": "finance.coinbase_exchange_market3.get",
  "inputs": {
    "product": "BTC-USD"
  }
}
```

### Order book for a pair

`finance.coinbase_exchange_market4.get` · `GET /products/{product}/book` · passed 3/3 live tests, ~20 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `product` | yes | string | `"BTC-USD"` |
| `level` | no | integer |  |

Example:

```json
{
  "action": "finance.coinbase_exchange_market4.get",
  "inputs": {
    "product": "BTC-USD"
  }
}
```

### Trading rules and status of a pair

`finance.coinbase_exchange_market5.get` · `GET /products/{product}` · passed 3/3 live tests, ~17 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `product` | yes | string | `"BTC-USD"` |

Example:

```json
{
  "action": "finance.coinbase_exchange_market5.get",
  "inputs": {
    "product": "BTC-USD"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.cdp.coinbase.com.
Publishes llms.txt.

