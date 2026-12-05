# NOAA National Water Prediction Service

Get a US river gauge's location, flood stage thresholds and latest observed and forecast status.

- **Category:** weather
- **Website:** https://api.water.noaa.gov/nwps/v1/docs/
- **API:** https://api.water.noaa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Details and flood categories for a river gauge

`weather.us_noaa_water_predic_rivers.get` · `GET /nwps/v1/gauges/{identifier}` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `identifier` | yes | string | `"PTTP1"` |

Example:

```json
{
  "action": "weather.us_noaa_water_predic_rivers.get",
  "inputs": {
    "identifier": "PTTP1"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.water.noaa.gov.

