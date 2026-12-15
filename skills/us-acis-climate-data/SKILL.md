# ACIS Climate Data (NOAA Regional Climate Centers)

Get daily temperature, rain and snow records for US weather stations and find the stations in a county.

- **Category:** weather
- **Website:** https://www.rcc-acis.org/docs_webservices.html
- **API:** https://data.rcc-acis.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Stations in a county

`weather.us_acis_climate_data_climate.get` · `GET /StnMeta` · passed 3/3 live tests, ~1705 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `county` | yes | string | `"36061"` |
| `output` | yes | string | `"json"` |

Example:

```json
{
  "action": "weather.us_acis_climate_data_climate.get",
  "inputs": {
    "county": "36061",
    "output": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.rcc-acis.org.

## Not used

- `/StnData`: failed live test: fetch failed

