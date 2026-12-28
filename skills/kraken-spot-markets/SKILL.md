# Kraken Spot Markets

Kraken, a US-based cryptocurrency exchange: live prices, daily candles, order books and recent trades for bitcoin, ether and other coins against the dollar and euro.

- **Category:** finance
- **Website:** https://docs.kraken.com/api/docs/rest-api/get-ticker-information
- **API:** https://api.kraken.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Whether the exchange is online, in maintenance or cancel-only

`finance.kraken_spot_markets_status.list` · `GET /0/public/SystemStatus` · passed 3/3 live tests, ~155 ms

Example:

```json
{
  "action": "finance.kraken_spot_markets_status.list",
  "inputs": {}
}
```

### Latest price, bid, ask, 24-hour volume, high and low for a pair

`finance.kraken_spot_markets_prices.get` · `GET /0/public/Ticker` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"XBTUSD"` |

Example:

```json
{
  "action": "finance.kraken_spot_markets_prices.get",
  "inputs": {
    "pair": "XBTUSD"
  }
}
```

### An asset's name, decimals and status

`finance.kraken_spot_markets_reference.list` · `GET /0/public/Assets` · passed 3/3 live tests, ~160 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `asset` | yes | string | `"XBT"` |

Example:

```json
{
  "action": "finance.kraken_spot_markets_reference.list",
  "inputs": {
    "asset": "XBT"
  }
}
```

### Open, high, low, close and volume candles

`finance.kraken_spot_markets_prices2.get` · `GET /0/public/OHLC` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"XBTUSD"` |
| `interval` | yes | integer | `1440` |

Example:

```json
{
  "action": "finance.kraken_spot_markets_prices2.get",
  "inputs": {
    "pair": "XBTUSD",
    "interval": 1440
  }
}
```

### Best bids and asks

`finance.kraken_spot_markets_orderbook.get` · `GET /0/public/Depth` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"XBTUSD"` |
| `count` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.kraken_spot_markets_orderbook.get",
  "inputs": {
    "pair": "XBTUSD",
    "count": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.kraken.com.
Publishes llms.txt.

