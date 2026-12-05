# Montgomery County GIS

Public records and map data published by Montgomery County GIS in the United States: Montgomery County Municipal Boundaries, Montgomery County Boundary, Montgomery County Parcels.

- **Category:** government
- **Website:** https://services1.arcgis.com/kOChldNuKsox8qZD/arcgis/rest/services
- **API:** https://services1.arcgis.com/kOChldNuKsox8qZD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montgomery County GIS

`government.usgis_montgomery_cou_services.list` · `GET /services` · passed 3/3 live tests, ~545 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montgomery_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Montgomery County Municipal Boundaries (Montgomery County GIS)

`government.usgis_montgomery_cou_top1.get` · `GET /services/Montgomery_County_Municipal_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

Montgomery County Municipal Boundaries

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
  "action": "government.usgis_montgomery_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Montgomery County Boundary (Montgomery County GIS)

`government.usgis_montgomery_cou_top2.get` · `GET /services/Montgomery_County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Montgomery County Boundary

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
  "action": "government.usgis_montgomery_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Montgomery County Parcels (Montgomery County GIS)

`government.usgis_montgomery_cou_top3.get` · `GET /services/Montgomery_County_Parcels/FeatureServer/6/query` · passed 3/3 live tests, ~56 ms

Montgomery County Parcels, published by Montgomery County GIS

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
  "action": "government.usgis_montgomery_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Montgomery County GIS

`government.usgis_montgomery_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~180 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Montgomery_County_Municipal_Boundaries"` |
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
  "action": "government.usgis_montgomery_cou_rows.get",
  "inputs": {
    "service": "Montgomery_County_Municipal_Boundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

