# NOAA NCEI Climate Data

NOAA's climate records: the global temperature anomaly by year, and yearly or daily summaries (temperature, rainfall) for individual weather stations.

- **Category:** weather
- **Website:** https://www.ncei.noaa.gov/support/access-data-service-api-user-documentation
- **API:** https://www.ncei.noaa.gov
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the yearly global land and ocean temperature anomaly

`weather.noaa_ncei_climate_da_climate.get` · `GET /access/monitoring/climate-at-a-glance/global/time-series/globe/land_ocean/tavg/12/12/{yearRange}/data.json` · passed 3/3 live tests, ~174 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `yearRange` | yes | string | `"1990-2025"` |

Example:

```json
{
  "action": "weather.noaa_ncei_climate_da_climate.get",
  "inputs": {
    "yearRange": "1990-2025"
  }
}
```

### Get yearly climate summaries for a weather station

`weather.noaa_ncei_climate_da_climate2.get` · `GET /access/services/data/v1` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset` | yes | string | `"global-summary-of-the-year"` |
| `stations` | yes | string | `"USW00094728"` |
| `startDate` | yes | string | `"2022-01-01"` |
| `endDate` | yes | string | `"2023-12-31"` |
| `format` | yes | string | `"json"` |
| `dataTypes` | no | string |  |

Example:

```json
{
  "action": "weather.noaa_ncei_climate_da_climate2.get",
  "inputs": {
    "dataset": "global-summary-of-the-year",
    "stations": "USW00094728",
    "startDate": "2022-01-01",
    "endDate": "2023-12-31",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.ncei.noaa.gov.
Forms found: 4 (3 search).

