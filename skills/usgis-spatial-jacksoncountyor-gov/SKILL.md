# Jackson County Development Services

Public records and map data published by Jackson County Development Services in the United States: Air Quality Maintenance Area, Soils, FEMA Flood Zones x.

- **Category:** government
- **Website:** https://spatial.jacksoncountyor.gov/arcgis/rest/services
- **API:** https://spatial.jacksoncountyor.gov/arcgis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jackson County Development Services

`government.usgis_spatial_jackso_services.list` · `GET /services` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_spatial_jackso_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Air Quality Maintenance Area (Jackson County Development Services)

`government.usgis_spatial_jackso_top1.get` · `GET /services/OpenData/BoundaryData/MapServer/0/query` · passed 3/3 live tests, ~192 ms

Air Quality Maintenance Area, published by Jackson County Development Services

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
  "action": "government.usgis_spatial_jackso_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Soils (Jackson County Development Services)

`government.usgis_spatial_jackso_top2.get` · `GET /services/OpenData/EvironmentalData/MapServer/0/query` · passed 3/3 live tests, ~113 ms

Soils, published by Jackson County Development Services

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
  "action": "government.usgis_spatial_jackso_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA Flood Zones x (Jackson County Development Services)

`government.usgis_spatial_jackso_top3.get` · `GET /services/DevServ/FEMAFloodZones/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

FEMA flood areas, Jackson County.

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
  "action": "government.usgis_spatial_jackso_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://spatial.jacksoncountyor.gov.

