# Backpack Exchange

Backpack, a regulated crypto exchange: prices, 24-hour statistics, order books and market listings.

- **Category:** finance
- **Website:** https://docs.backpack.exchange/
- **API:** https://api.backpack.exchange
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### All markets with their trading rules

`finance.backpack_exchange_reference.list` · `GET /api/v1/markets` · passed 3/3 live tests, ~220 ms

Example:

```json
{
  "action": "finance.backpack_exchange_reference.list",
  "inputs": {}
}
```

### Latest price and 24-hour statistics for a market

`finance.backpack_exchange_prices.get` · `GET /api/v1/ticker` · passed 3/3 live tests, ~293 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC_USDC"` |

Example:

```json
{
  "action": "finance.backpack_exchange_prices.get",
  "inputs": {
    "symbol": "BTC_USDC"
  }
}
```

### Order book for a market

`finance.backpack_exchange_orderbook.get` · `GET /api/v1/depth` · passed 3/3 live tests, ~197 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"SOL_USDC"` |

Example:

```json
{
  "action": "finance.backpack_exchange_orderbook.get",
  "inputs": {
    "symbol": "SOL_USDC"
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.backpack.exchange.

