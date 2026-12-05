# Darlington County Planning

Public records and map data published by Darlington County Planning in the United States: City limits, AIRPORT DISTRICT gdb, DARLINGTON CO. MS4 ZONES.

- **Category:** government
- **Website:** https://services5.arcgis.com/8FJikaProY6O3ncx/arcgis/rest/services
- **API:** https://services5.arcgis.com/8FJikaProY6O3ncx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Darlington County Planning

`government.usgis_darlington_cou_services.list` · `GET /services` · passed 3/3 live tests, ~271 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_darlington_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City limits (Darlington County Planning)

`government.usgis_darlington_cou_top1.get` · `GET /services/City_limits/FeatureServer/1/query` · passed 3/3 live tests, ~107 ms

City limits inside Darlington County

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
  "action": "government.usgis_darlington_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Darlington County Planning

`government.usgis_darlington_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~27 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_limits"` |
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
  "action": "government.usgis_darlington_cou_rows.get",
  "inputs": {
    "service": "City_limits",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/AIRPORT_DISTRICT_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/MS4_ZONES/FeatureServer/0/query`: failed live test: site returned an error

