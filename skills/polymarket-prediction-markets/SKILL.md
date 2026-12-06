# Polymarket Prediction Markets

Polymarket, the largest prediction market: live odds on elections, central bank decisions, company events, crypto prices and world news, with trading volume and liquidity for each question.

- **Category:** finance
- **Website:** https://docs.polymarket.com/
- **API:** https://gamma-api.polymarket.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Markets with question, outcome prices, volume and end date

`finance.polymarket_predictio_markets.list` · `GET /markets` · passed 3/3 live tests, ~62 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `5` |
| `closed` | no | boolean |  |
| `order` | no | string |  |
| `ascending` | no | boolean |  |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "finance.polymarket_predictio_markets.list",
  "inputs": {
    "limit": 5
  }
}
```

### Events (a topic grouping related markets), with title, volume and markets

`finance.polymarket_predictio_events.list` · `GET /events` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `3` |
| `closed` | no | boolean |  |
| `order` | no | string |  |
| `ascending` | no | boolean |  |

Example:

```json
{
  "action": "finance.polymarket_predictio_events.list",
  "inputs": {
    "limit": 3
  }
}
```

### Search markets and events by words

`finance.polymarket_predictio_search.search` · `GET /public-search` · passed 3/3 live tests, ~93 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"fed"` |

Example:

```json
{
  "action": "finance.polymarket_predictio_search.search",
  "inputs": {
    "q": "fed"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.polymarket.com.
Publishes llms.txt.

