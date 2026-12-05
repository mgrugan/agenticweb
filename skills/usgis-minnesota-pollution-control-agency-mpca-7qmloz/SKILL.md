# Minnesota Pollution Control Agency (MPCA)

Public records and map data published by Minnesota Pollution Control Agency (MPCA) in the United States: Stream Gages 2021, Source Areas, Nutrients by facility and watershed gdb.

- **Category:** government
- **Website:** https://services2.arcgis.com/7QMLozViUIV7KGFq/arcgis/rest/services
- **API:** https://services2.arcgis.com/7QMLozViUIV7KGFq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Minnesota Pollution Control Agency (M…

`government.usgis_minnesota_poll_services.list` · `GET /services` · passed 3/3 live tests, ~1331 ms

List the map data services published by Minnesota Pollution Control Agency (MPCA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_minnesota_poll_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Stream Gages 2021 (Minnesota Pollution Control Agency (MPCA))

`government.usgis_minnesota_poll_top1.get` · `GET /services/Stream_Gages_2021/FeatureServer/1/query` · passed 3/3 live tests, ~138 ms

USGS, MN-DNR & MPCA Cooperative Stream Gages, and MPCA Load Monitoring Network

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_minnesota_poll_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Minnesota Pollution Control Agency …

`government.usgis_minnesota_poll_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~64 ms

Get rows from any data layer published by Minnesota Pollution Control Agency (MPCA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Stream_Gages_2021"` |
| `layer` | yes | integer | `1` |
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_minnesota_poll_rows.get",
  "inputs": {
    "service": "Stream_Gages_2021",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Source_Areas/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Nutrients_by_facility_and_watershed_gdb/FeatureServer/0/query`: failed live test: site returned an error

