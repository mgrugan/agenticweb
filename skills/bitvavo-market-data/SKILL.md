# Bitvavo Market Data

Live cryptocurrency prices in euros from Bitvavo, a large Dutch exchange.

- **Category:** finance
- **Website:** https://docs.bitvavo.com/
- **API:** https://api.bitvavo.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### 24-hour statistics for a market

`finance.bitvavo_market_data_market.get` · `GET /v2/ticker/24h` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `market` | yes | string | `"BTC-EUR"` |

Example:

```json
{
  "action": "finance.bitvavo_market_data_market.get",
  "inputs": {
    "market": "BTC-EUR"
  }
}
```

### Latest price of a market

`finance.bitvavo_market_data_market2.get` · `GET /v2/ticker/price` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `market` | yes | string | `"BTC-EUR"` |

Example:

```json
{
  "action": "finance.bitvavo_market_data_market2.get",
  "inputs": {
    "market": "BTC-EUR"
  }
}
```

### Price candles for a market

`finance.bitvavo_market_data_market3.get` · `GET /v2/{market}/candles` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `market` | yes | string | `"BTC-EUR"` |
| `interval` | yes | string | `"1d"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.bitvavo_market_data_market3.get",
  "inputs": {
    "market": "BTC-EUR",
    "interval": "1d",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.bitvavo.com.
OpenSearch: https://docs.bitvavo.com/opensearch.xml
Publishes llms.txt.

