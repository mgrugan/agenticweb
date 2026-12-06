# World Bank Data360

List indicators in a World Bank database and get indicator values by country and year.

- **Category:** data
- **Website:** https://data360.worldbank.org/en/api
- **API:** https://data360api.worldbank.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Indicator IDs in a database

`data.intl_world_bank_data_indicators.list` · `GET /data360/indicators` · passed 3/3 live tests, ~3792 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `datasetId` | yes | string | `"WB_WDI"` |

Example:

```json
{
  "action": "data.intl_world_bank_data_indicators.list",
  "inputs": {
    "datasetId": "WB_WDI"
  }
}
```

### Indicator values for a country

`data.intl_world_bank_data_indicators.get` · `GET /data360/data` · passed 3/3 live tests, ~203 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `DATABASE_ID` | yes | string | `"WB_WDI"` |
| `INDICATOR` | yes | string | `"WB_WDI_SP_POP_TOTL"` |
| `REF_AREA` | yes | string | `"KEN"` |
| `timePeriodFrom` | yes | string | `"2020"` |
| `timePeriodTo` | yes | string | `"2022"` |

Example:

```json
{
  "action": "data.intl_world_bank_data_indicators.get",
  "inputs": {
    "DATABASE_ID": "WB_WDI",
    "INDICATOR": "WB_WDI_SP_POP_TOTL",
    "REF_AREA": "KEN",
    "timePeriodFrom": "2020",
    "timePeriodTo": "2022"
  }
}
```

## Site map

Crawled 3 page(s) on https://data360.worldbank.org.
Forms found: 4 (0 search).

