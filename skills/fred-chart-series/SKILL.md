# FRED Economic Data (chart series)

US economic time series from FRED, the St. Louis Fed's database: GDP, unemployment, inflation, interest rates, money supply and hundreds of thousands more. This uses the data feed behind FRED's public charts (the documented FRED API needs a key).

- **Category:** finance
- **Website:** https://fred.stlouisfed.org/
- **API:** https://fred.stlouisfed.org
- **robots.txt:** 6 rules apply, crawl delay 1s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### A series' title, units, frequency and full history of values

`finance.fred_chart_series_series.list` · `GET /graph/api/series/` · passed 3/3 live tests, ~201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"UNRATE"` |
| `obs` | yes | boolean | `true` |

Example:

```json
{
  "action": "finance.fred_chart_series_series.list",
  "inputs": {
    "id": "UNRATE",
    "obs": true
  }
}
```

## Site map

Crawled 3 page(s) on https://fred.stlouisfed.org.
Forms found: 5 (0 search).

