# Oklahoma Department of Agriculture - Animal Industry

Public records and map data published by Oklahoma Department of Agriculture - Animal Industry in the United States: New World Screwworm Report Form - Oklahoma Dept of Ag - OSU, County Boundary.

- **Category:** government
- **Website:** https://services5.arcgis.com/e20llBdMmHqtpt5T/arcgis/rest/services
- **API:** https://services5.arcgis.com/e20llBdMmHqtpt5T/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oklahoma Department of Agriculture - …

`government.usgis_oklahoma_depar_services.list` · `GET /services` · passed 3/3 live tests, ~172 ms

List the map data services published by Oklahoma Department of Agriculture - Animal Industry

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oklahoma_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### New World Screwworm Report Form - Oklahoma Dept of Ag - OSU (Oklahoma Departm…

`government.usgis_oklahoma_depar_top1.get` · `GET /services/service_1eb3d3b4e4024eedb92a176c7e568cb3/FeatureServer/0/query` · passed 3/3 live tests, ~227 ms

Feature layer containing reported observations related to New World Screwworm in Oklahoma.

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
  "action": "government.usgis_oklahoma_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oklahoma Department of Agriculture …

`government.usgis_oklahoma_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~138 ms

Get rows from any data layer published by Oklahoma Department of Agriculture - Animal Industry

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"service_1eb3d3b4e4024eedb92a176c7e568cb3"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_oklahoma_depar_rows.get",
  "inputs": {
    "service": "service_1eb3d3b4e4024eedb92a176c7e568cb3",
    "layer": 0,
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

- `/services/County_Boundary/FeatureServer/0/query`: failed live test: site returned an error

