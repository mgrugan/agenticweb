# NOAA NCEI Climate Station Finder

Find US and global climate observation stations (GHCN daily and others) by state, with their record start and end dates.

- **Category:** weather
- **Website:** https://gis.ncdc.noaa.gov/arcgis/rest/services/cdo/stations/MapServer
- **API:** https://gis.ncdc.noaa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find GHCN daily stations

`weather.us_noaa_ncei_station_climate.get` · `GET /arcgis/rest/services/cdo/stations/MapServer/1/query` · passed 3/3 live tests, ~244 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STATE='Delaware'"` |
| `outFields` | yes | string | `"STATION_ID,STATION_NAME,STATE,DATA_BEGIN_DATE,DATA_END_DATE,LATITUDE,LONGITUDE,ELEVATION"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "weather.us_noaa_ncei_station_climate.get",
  "inputs": {
    "where": "STATE='Delaware'",
    "outFields": "STATION_ID,STATION_NAME,STATE,DATA_BEGIN_DATE,DATA_END_DATE,LATITUDE,LONGITUDE,ELEVATION",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://gis.ncdc.noaa.gov.
Forms found: 2 (0 search).

