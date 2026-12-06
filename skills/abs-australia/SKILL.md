# Australian Bureau of Statistics

Official Australian statistics from the ABS: consumer price inflation and the unemployment rate.

- **Category:** finance
- **Website:** https://www.abs.gov.au/about/data-services/application-programming-interfaces-apis/data-api-user-guide
- **API:** https://data.api.abs.gov.au
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Monthly unemployment rate, seasonally adjusted

`finance.abs_australia_labour.get` · `GET /rest/data/LF/M13.3.1599.20.AUS.M` · passed 3/3 live tests, ~1054 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"jsondata"` |
| `lastNObservations` | no | integer |  |

Example:

```json
{
  "action": "finance.abs_australia_labour.get",
  "inputs": {
    "format": "jsondata"
  }
}
```

### Quarterly consumer price index (all groups)

`finance.abs_australia_inflation.get` · `GET /rest/data/CPI/1.10001.10.{region}.Q` · passed 3/3 live tests, ~702 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `region` | yes | string | `"50"` |
| `format` | yes | string | `"jsondata"` |
| `lastNObservations` | no | integer |  |

Example:

```json
{
  "action": "finance.abs_australia_inflation.get",
  "inputs": {
    "region": "50",
    "format": "jsondata"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.abs.gov.au.
Forms found: 5 (5 search).

