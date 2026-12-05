# Montana Department of Transportation

Public records and map data published by Montana Department of Transportation in the United States: Montana Rest Areas, MDT Active Projects, MT Statewide Routes.

- **Category:** government
- **Website:** https://services1.arcgis.com/dKlvxNSUvl36IGMp/arcgis/rest/services
- **API:** https://services1.arcgis.com/dKlvxNSUvl36IGMp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montana Department of Transportation

`government.usgis_montana_depart_services.list` · `GET /services` · passed 3/3 live tests, ~278 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montana_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Montana Rest Areas (Montana Department of Transportation)

`government.usgis_montana_depart_top1.get` · `GET /services/Montana_Rest_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Locations of parking and rest areas along Montana On-system routes used for display, spatial analysis and mapping.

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
  "action": "government.usgis_montana_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDT Active Projects (Montana Department of Transportation)

`government.usgis_montana_depart_top2.get` · `GET /services/MDT_ACTIVE_PROJECTS_OFFICIAL/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

MDT Active Projects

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
  "action": "government.usgis_montana_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MT Statewide Routes (Montana Department of Transportation)

`government.usgis_montana_depart_top3.get` · `GET /services/MT_Statewide_Routes/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

MDT Statewide Routes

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
  "action": "government.usgis_montana_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Montana Department of Transportation

`government.usgis_montana_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Montana_Rest_Areas"` |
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
  "action": "government.usgis_montana_depart_rows.get",
  "inputs": {
    "service": "Montana_Rest_Areas",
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

