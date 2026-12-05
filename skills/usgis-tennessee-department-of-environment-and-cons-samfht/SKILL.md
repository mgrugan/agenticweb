# Tennessee Department of Environment and Conservation

Public records and map data published by Tennessee Department of Environment and Conservation in the United States: OP Collaborative Recreation Parcels, OPORC POI View, Trail Line - Delaware & Hudson Rail Trail.

- **Category:** government
- **Website:** https://services9.arcgis.com/SamFhTsFobuXbRCf/arcgis/rest/services
- **API:** https://services9.arcgis.com/SamFhTsFobuXbRCf/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tennessee Department of Environment a…

`government.usgis_tennessee_depa_services.list` · `GET /services` · passed 3/3 live tests, ~248 ms

List the map data services published by Tennessee Department of Environment and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tennessee_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OP Collaborative Recreation Parcels (Tennessee Department of Environment and …

`government.usgis_tennessee_depa_top1.get` · `GET /services/OP_Collaborative_Recreation_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Recreational Lands in and around the Olympic Peninsula. Sourced from Washington Recreation & Conservation Office (RCO) data.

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
  "action": "government.usgis_tennessee_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OPORC POI View (Tennessee Department of Environment and Conservation)

`government.usgis_tennessee_depa_top2.get` · `GET /services/OPORC_POIs_Updated_12_11_2025/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

OPORC Recreation Points of Interest v1.2 (Updated 1/15/2026)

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
  "action": "government.usgis_tennessee_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trail Line - Delaware & Hudson Rail Trail (Tennessee Department of Environmen…

`government.usgis_tennessee_depa_top3.get` · `GET /services/DHRT_view/FeatureServer/0/query` · passed 3/3 live tests, ~746 ms

Delaware & Hudson Rail Trail Feature Layer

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
  "action": "government.usgis_tennessee_depa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Tennessee Department of Environment…

`government.usgis_tennessee_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by Tennessee Department of Environment and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OP_Collaborative_Recreation_Parcels"` |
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
  "action": "government.usgis_tennessee_depa_rows.get",
  "inputs": {
    "service": "OP_Collaborative_Recreation_Parcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

