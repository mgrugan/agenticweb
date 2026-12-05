# Delta County Colorado GIS

Public records and map data published by Delta County Colorado GIS in the United States: Map12 WFL1, City Reference Map WFL1, Delta County Parcels 01232025.

- **Category:** government
- **Website:** https://services3.arcgis.com/iISaUisYi4rM2M0D/arcgis/rest/services
- **API:** https://services3.arcgis.com/iISaUisYi4rM2M0D/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Delta County Colorado GIS

`government.usgis_delta_county_c_services.list` · `GET /services` · passed 3/3 live tests, ~120 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_delta_county_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Map12 WFL1 (Delta County Colorado GIS)

`government.usgis_delta_county_c_top1.get` · `GET /services/Map12_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

map12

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
  "action": "government.usgis_delta_county_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Reference Map WFL1 (Delta County Colorado GIS)

`government.usgis_delta_county_c_top2.get` · `GET /services/City_Reference_Map_WFL1/FeatureServer/100/query` · passed 3/3 live tests, ~91 ms

City Reference Map WFL1, published by Delta County Colorado GIS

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
  "action": "government.usgis_delta_county_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Delta County Colorado GIS

`government.usgis_delta_county_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Map12_WFL1"` |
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
  "action": "government.usgis_delta_county_c_rows.get",
  "inputs": {
    "service": "Map12_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Delta_County_Parcels_01232025/FeatureServer/0/query`: failed live test: site returned an error

