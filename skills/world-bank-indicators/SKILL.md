# World Bank Open Data

Country statistics from the World Bank: population, GDP, life expectancy and thousands more indicators.

- **Category:** data
- **Website:** https://datahelpdesk.worldbank.org/knowledgebase/articles/889392
- **API:** https://api.worldbank.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Region, income level and capital of a country

`data.world_bank_indicator_countries.get` · `GET /v2/country/{country}` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"BR"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "data.world_bank_indicator_countries.get",
  "inputs": {
    "country": "BR",
    "format": "json"
  }
}
```

### Yearly values of an indicator for a country

`data.world_bank_indicator_indicators.get` · `GET /v2/country/{country}/indicator/{indicator}` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"GB"` |
| `indicator` | yes | string | `"SP.POP.TOTL"` |
| `format` | yes | string | `"json"` |
| `per_page` | no | integer | `5` |

Example:

```json
{
  "action": "data.world_bank_indicator_indicators.get",
  "inputs": {
    "country": "GB",
    "indicator": "SP.POP.TOTL",
    "format": "json",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://datahelpdesk.worldbank.org.
Forms found: 18 (6 search).

