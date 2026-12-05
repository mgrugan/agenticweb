# Planning and Zoning

Public records and map data published by Planning and Zoning in the United States: NCSWA BASEMAP, CRITICAL MANAGEMENT AREA MAP.

- **Category:** government
- **Website:** https://services2.arcgis.com/WexOnM0vIyrVcdaI/arcgis/rest/services
- **API:** https://services2.arcgis.com/WexOnM0vIyrVcdaI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Planning and Zoning

`government.usgis_planning_and_z_services.list` · `GET /services` · passed 3/3 live tests, ~834 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_planning_and_z_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NCSWA BASEMAP (Planning and Zoning)

`government.usgis_planning_and_z_top1.get` · `GET /services/NCSWA_BASEMAP/FeatureServer/0/query` · passed 3/3 live tests, ~227 ms

NCSWA-BaseMap is a collaborated effort between Solid Waste and the County of Rio Arriba to assist in identifying a physical address, parcel number, and network of roads.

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
  "action": "government.usgis_planning_and_z_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CRITICAL MANAGEMENT AREA MAP (Planning and Zoning)

`government.usgis_planning_and_z_top2.get` · `GET /services/CRITICAL_MANAGEMENT_AREA_MAP/FeatureServer/0/query` · passed 3/3 live tests, ~221 ms

Critical Management Area Map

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
  "action": "government.usgis_planning_and_z_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Planning and Zoning

`government.usgis_planning_and_z_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NCSWA_BASEMAP"` |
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
  "action": "government.usgis_planning_and_z_rows.get",
  "inputs": {
    "service": "NCSWA_BASEMAP",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

