# DOE OSTI.GOV Research Records

Search US Department of Energy research reports, articles and datasets.

- **Category:** science
- **Website:** https://www.osti.gov/api/v1/docs
- **API:** https://www.osti.gov
- **robots.txt:** 14 rules apply
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search DOE research records

`science.us_doe_osti_energy.search` · `GET /api/v1/records` · passed 3/3 live tests, ~163 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"photovoltaic"` |
| `rows` | no | integer | `3` |

Example:

```json
{
  "action": "science.us_doe_osti_energy.search",
  "inputs": {
    "q": "photovoltaic",
    "rows": 3
  }
}
```

### Search DOE datasets

`science.us_doe_osti_energy2.search` · `GET /dataexplorer/api/v1/records` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"wind"` |
| `rows` | no | integer | `3` |

Example:

```json
{
  "action": "science.us_doe_osti_energy2.search",
  "inputs": {
    "q": "wind",
    "rows": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://www.osti.gov.

