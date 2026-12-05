# City of Hope Arkansas' GIS Department

Public records and map data published by City of Hope Arkansas' GIS Department in the United States: Basic layers, Sewer, Address points2.

- **Category:** government
- **Website:** https://services5.arcgis.com/RVMSajYQji1bjmZ4/arcgis/rest/services
- **API:** https://services5.arcgis.com/RVMSajYQji1bjmZ4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Hope Arkansas' GIS Department

`government.usgis_city_of_hope_a_services.list` · `GET /services` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_hope_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Basic layers (City of Hope Arkansas' GIS Department)

`government.usgis_city_of_hope_a_top1.get` · `GET /services/Basic_layers/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

City of Hope Arkansas streets and city limits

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
  "action": "government.usgis_city_of_hope_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sewer (City of Hope Arkansas' GIS Department)

`government.usgis_city_of_hope_a_top2.get` · `GET /services/Sewer/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

City of Hope Sanitary Sewer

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
  "action": "government.usgis_city_of_hope_a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address points2 (City of Hope Arkansas' GIS Department)

`government.usgis_city_of_hope_a_top3.get` · `GET /services/Address_points2/FeatureServer/1/query` · passed 3/3 live tests, ~117 ms

City of Hope Arkansas address points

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
  "action": "government.usgis_city_of_hope_a_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Hope Arkansas' GIS Department

`government.usgis_city_of_hope_a_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Basic_layers"` |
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
  "action": "government.usgis_city_of_hope_a_rows.get",
  "inputs": {
    "service": "Basic_layers",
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

