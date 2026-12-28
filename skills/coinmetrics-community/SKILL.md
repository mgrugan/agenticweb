# Coin Metrics Community

Daily reference prices in US dollars and on-chain metrics (active addresses, supply, fees) for crypto assets, useful for fair-value and year-end valuation support.

- **Category:** finance
- **Website:** https://docs.coinmetrics.io/api/v4
- **API:** https://community-api.coinmetrics.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Metrics available for an asset

`finance.coinmetrics_communit_crypto.list` · `GET /v4/catalog/assets` · passed 3/3 live tests, ~2692 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `assets` | yes | string | `"btc"` |

Example:

```json
{
  "action": "finance.coinmetrics_communit_crypto.list",
  "inputs": {
    "assets": "btc"
  }
}
```

### Daily metrics for one or more assets

`finance.coinmetrics_communit_crypto2.list` · `GET /v4/timeseries/asset-metrics` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `assets` | yes | string | `"btc"` |
| `metrics` | yes | string | `"PriceUSD"` |
| `frequency` | yes | string | `"1d"` |
| `page_size` | yes | integer | `3` |
| `start_time` | no | string |  |
| `end_time` | no | string |  |

Example:

```json
{
  "action": "finance.coinmetrics_communit_crypto2.list",
  "inputs": {
    "assets": "btc",
    "metrics": "PriceUSD",
    "frequency": "1d",
    "page_size": 3
  }
}
```

## Site map

Crawled 0 page(s) on https://docs.coinmetrics.io.

