# ACIS Climate Data (NOAA Regional Climate Centers)

Get daily temperature, rain and snow records for US weather stations and find the stations in a county.

- **Category:** weather
- **Website:** https://www.rcc-acis.org/docs_webservices.html
- **API:** https://data.rcc-acis.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Stations in a county

`weather.us_acis_climate_data_climate.get` · `GET /StnMeta` · passed 3/3 live tests, ~1199 ms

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

### Daily climate records for one station

`weather.us_acis_climate_data_climate2.get` · `GET /StnData` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sid` | yes | string | `"KNYC"` |
| `sdate` | yes | string | `"2024-01-01"` |
| `edate` | yes | string | `"2024-01-05"` |
| `elems` | yes | string | `"maxt,mint,pcpn"` |
| `output` | yes | string | `"json"` |

Example:

```json
{
  "action": "weather.us_acis_climate_data_climate2.get",
  "inputs": {
    "sid": "KNYC",
    "sdate": "2024-01-01",
    "edate": "2024-01-05",
    "elems": "maxt,mint,pcpn",
    "output": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.rcc-acis.org.

