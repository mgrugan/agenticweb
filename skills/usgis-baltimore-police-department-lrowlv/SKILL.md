# Baltimore Police Department

Public records and map data published by Baltimore Police Department in the United States: Districts, Sectors, Posts - Redistricting 2023, Map2020 WFL1.

- **Category:** government
- **Website:** https://services6.arcgis.com/lRowlV1r8ZxvfKme/arcgis/rest/services
- **API:** https://services6.arcgis.com/lRowlV1r8ZxvfKme/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Baltimore Police Department

`government.usgis_baltimore_poli_services.list` · `GET /services` · passed 3/3 live tests, ~194 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_baltimore_poli_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Districts, Sectors, Posts - Redistricting 2023 (Baltimore Police Department)

`government.usgis_baltimore_poli_top1.get` · `GET /services/Final_RedistrictingBoundaries_shapefilesforAGOL/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Districts, Sectors, Posts 10/3/2024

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
  "action": "government.usgis_baltimore_poli_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Map2020 WFL1 (Baltimore Police Department)

`government.usgis_baltimore_poli_top2.get` · `GET /services/Map2020_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~136 ms

Map 2020 Homicides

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
  "action": "government.usgis_baltimore_poli_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Baltimore Police Department

`government.usgis_baltimore_poli_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Final_RedistrictingBoundaries_shapefilesforAGOL"` |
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
  "action": "government.usgis_baltimore_poli_rows.get",
  "inputs": {
    "service": "Final_RedistrictingBoundaries_shapefilesforAGOL",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

