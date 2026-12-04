# Poloniex Market Data

Live cryptocurrency prices and 24-hour statistics from the Poloniex exchange.

- **Category:** finance
- **Website:** https://api-docs.poloniex.com/spot/api/public/market-data
- **API:** https://api.poloniex.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest price and daily change of a pair

`finance.poloniex_market_data_market.get` · `GET /markets/{symbol}/price` · passed 3/3 live tests, ~150 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC_USDT"` |

Example:

```json
{
  "action": "finance.poloniex_market_data_market.get",
  "inputs": {
    "symbol": "BTC_USDT"
  }
}
```

### 24-hour statistics for a pair

`finance.poloniex_market_data_market2.get` · `GET /markets/{symbol}/ticker24h` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC_USDT"` |

Example:

```json
{
  "action": "finance.poloniex_market_data_market2.get",
  "inputs": {
    "symbol": "BTC_USDT"
  }
}
```

## Site map

Crawled 3 page(s) on https://api-docs.poloniex.com.

