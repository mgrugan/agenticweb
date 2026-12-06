# Crypto.com Exchange Market Data

Live cryptocurrency market data from the Crypto.com Exchange: tickers, candles and order books.

- **Category:** finance
- **Website:** https://exchange-docs.crypto.com/exchange/v1/rest-ws/index.html
- **API:** https://api.crypto.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Last price and 24-hour statistics for an instrument

`finance.crypto_exchange_market.list` · `GET /exchange/v1/public/get-tickers` · passed 3/3 live tests, ~187 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `instrument_name` | yes | string | `"BTC_USDT"` |

Example:

```json
{
  "action": "finance.crypto_exchange_market.list",
  "inputs": {
    "instrument_name": "BTC_USDT"
  }
}
```

### Price candles for an instrument

`finance.crypto_exchange_market.get` · `GET /exchange/v1/public/get-candlestick` · passed 3/3 live tests, ~201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `instrument_name` | yes | string | `"BTC_USDT"` |
| `timeframe` | no | string |  |
| `count` | no | integer | `5` |

Example:

```json
{
  "action": "finance.crypto_exchange_market.get",
  "inputs": {
    "instrument_name": "BTC_USDT",
    "count": 5
  }
}
```

### Order book for an instrument

`finance.crypto_exchange_market2.get` · `GET /exchange/v1/public/get-book` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `instrument_name` | yes | string | `"BTC_USDT"` |
| `depth` | no | integer |  |

Example:

```json
{
  "action": "finance.crypto_exchange_market2.get",
  "inputs": {
    "instrument_name": "BTC_USDT"
  }
}
```

## Site map

Crawled 1 page(s) on https://exchange-docs.crypto.com.

