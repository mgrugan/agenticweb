# Japan Statistics Dashboard

Headline Japanese government statistics (population, GDP, prices, labour, industry) as time series for the country or a prefecture.

- **Category:** data
- **Website:** https://dashboard.e-stat.go.jp/en/static/api
- **API:** https://dashboard.e-stat.go.jp
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up what an indicator measures, its unit and its source

`data.japan_statistics_das_statistics.get` · `GET /api/1.0/Json/getIndicatorInfo` · passed 3/3 live tests, ~381 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `IndicatorCode` | yes | string | `"0201010000000010000"` |
| `Lang` | no | string |  |

Example:

```json
{
  "action": "data.japan_statistics_das_statistics.get",
  "inputs": {
    "IndicatorCode": "0201010000000010000"
  }
}
```

## Site map

Crawled 3 page(s) on https://dashboard.e-stat.go.jp.
Forms found: 5 (0 search).

## Not used

- `/api/1.0/Json/getData`: failed live test: response exceeds 1000000 bytes

