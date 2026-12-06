# NOAA Tides and Currents (CO-OPS)

Get tide predictions, observed water levels and station details for US coastal stations.

- **Category:** weather
- **Website:** https://api.tidesandcurrents.noaa.gov/api/prod/
- **API:** https://api.tidesandcurrents.noaa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Metadata for one station

`weather.us_noaa_tides_curren_tides.get` · `GET /mdapi/prod/webapi/stations/{station}.json` · passed 3/3 live tests, ~63 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `station` | yes | string | `"9414290"` |

Example:

```json
{
  "action": "weather.us_noaa_tides_curren_tides.get",
  "inputs": {
    "station": "9414290"
  }
}
```

### Tide predictions or observations for a station and date range

`weather.us_noaa_tides_curren_tides2.get` · `GET /api/prod/datagetter` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `station` | yes | string | `"9414290"` |
| `product` | yes | string | `"predictions"` |
| `begin_date` | yes | string | `"20240101"` |
| `end_date` | yes | string | `"20240102"` |
| `datum` | yes | string | `"MLLW"` |
| `time_zone` | yes | string | `"gmt"` |
| `units` | yes | string | `"metric"` |
| `interval` | yes | string | `"hilo"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "weather.us_noaa_tides_curren_tides2.get",
  "inputs": {
    "station": "9414290",
    "product": "predictions",
    "begin_date": "20240101",
    "end_date": "20240102",
    "datum": "MLLW",
    "time_zone": "gmt",
    "units": "metric",
    "interval": "hilo",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://api.tidesandcurrents.noaa.gov.

