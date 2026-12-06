# Gemini Market Data

Live cryptocurrency market data from the Gemini exchange: prices, 24-hour ranges, daily candles and trading pair details.

- **Category:** finance
- **Website:** https://docs.gemini.com/rest/market-data
- **API:** https://api.gemini.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current price and 24-hour change of every pair

`finance.gemini_market_data_market.get` · `GET /v1/pricefeed` · passed 3/3 live tests, ~67 ms

Example:

```json
{
  "action": "finance.gemini_market_data_market.get",
  "inputs": {}
}
```

### Price, 24-hour high/low and hourly prices for a pair

`finance.gemini_market_data_market2.get` · `GET /v2/ticker/{symbol}` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btcusd"` |

Example:

```json
{
  "action": "finance.gemini_market_data_market2.get",
  "inputs": {
    "symbol": "btcusd"
  }
}
```

### Last price, bid, ask and 24-hour volume

`finance.gemini_market_data_market3.get` · `GET /v1/pubticker/{symbol}` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btcusd"` |

Example:

```json
{
  "action": "finance.gemini_market_data_market3.get",
  "inputs": {
    "symbol": "btcusd"
  }
}
```

### Trading rules for a pair

`finance.gemini_market_data_market4.get` · `GET /v1/symbols/details/{symbol}` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btcusd"` |

Example:

```json
{
  "action": "finance.gemini_market_data_market4.get",
  "inputs": {
    "symbol": "btcusd"
  }
}
```

### Price candles for a pair

`finance.gemini_market_data_market5.get` · `GET /v2/candles/{symbol}/{timeframe}` · passed 3/3 live tests, ~78 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btcusd"` |
| `timeframe` | yes | string | `"1day"` |

Example:

```json
{
  "action": "finance.gemini_market_data_market5.get",
  "inputs": {
    "symbol": "btcusd",
    "timeframe": "1day"
  }
}
```

## Site map

Crawled 0 page(s) on https://docs.gemini.com.

