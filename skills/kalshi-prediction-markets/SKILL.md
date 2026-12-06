# Kalshi Prediction Markets

Kalshi, the US-regulated exchange where people trade on real-world outcomes: Federal Reserve rate decisions, inflation readings, elections, weather and more. Prices read as the market's probability that something happens.

- **Category:** finance
- **Website:** https://docs.kalshi.com/
- **API:** https://api.elections.kalshi.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Whether the exchange and trading are currently active

`finance.kalshi_prediction_ma_status.list` · `GET /trade-api/v2/exchange/status` · passed 3/3 live tests, ~81 ms

Example:

```json
{
  "action": "finance.kalshi_prediction_ma_status.list",
  "inputs": {}
}
```

### Standard trading hours and scheduled maintenance windows

`finance.kalshi_prediction_ma_status.get` · `GET /trade-api/v2/exchange/schedule` · passed 3/3 live tests, ~51 ms

Example:

```json
{
  "action": "finance.kalshi_prediction_ma_status.get",
  "inputs": {}
}
```

### Markets with current yes/no prices, volume and closing time

`finance.kalshi_prediction_ma_markets.list` · `GET /trade-api/v2/markets` · passed 3/3 live tests, ~56 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `5` |
| `status` | no | string |  |
| `series_ticker` | no | string |  |
| `cursor` | no | string |  |

Example:

```json
{
  "action": "finance.kalshi_prediction_ma_markets.list",
  "inputs": {
    "limit": 5
  }
}
```

### Events (a question with one or more markets), with category and title

`finance.kalshi_prediction_ma_events.list` · `GET /trade-api/v2/events` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `5` |
| `status` | no | string |  |
| `series_ticker` | no | string |  |

Example:

```json
{
  "action": "finance.kalshi_prediction_ma_events.list",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.kalshi.com.
Publishes llms.txt.

