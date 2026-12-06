# UK Office for National Statistics

Official UK economic statistics from the ONS: inflation, GDP growth, unemployment and other headline time series, plus a search over everything the ONS publishes.

- **Category:** finance
- **Website:** https://developer.ons.gov.uk/
- **API:** https://api.beta.ons.gov.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Full history of a headline time series

`finance.uk_ons_statistics_series.get` · `GET /v1/data` · passed 3/3 live tests, ~160 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `uri` | yes | string | `"/economy/inflationandpriceindices/timeseries/d7g7/mm23"` |

Example:

```json
{
  "action": "finance.uk_ons_statistics_series.get",
  "inputs": {
    "uri": "/economy/inflationandpriceindices/timeseries/d7g7/mm23"
  }
}
```

### Search ONS publications and data

`finance.uk_ons_statistics_search.search` · `GET /v1/search` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"inflation"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "finance.uk_ons_statistics_search.search",
  "inputs": {
    "q": "inflation",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://developer.ons.gov.uk.
Forms found: 6 (0 search).

