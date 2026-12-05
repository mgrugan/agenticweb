# Southeast Michigan Council of Governments.

Public records and map data published by Southeast Michigan Council of Governments. in the United States: Marengo Watershed Workshop WFL1, Administrative Boundary for Minnesota Point, Building Footprints MP.

- **Category:** government
- **Website:** https://services9.arcgis.com/8NmlvbJP7GiTD9uZ/arcgis/rest/services
- **API:** https://services9.arcgis.com/8NmlvbJP7GiTD9uZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Southeast Michigan Council of Governm…

`government.usgis_southeast_mich_services.list` · `GET /services` · passed 3/3 live tests, ~253 ms

List the map data services published by Southeast Michigan Council of Governments.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_southeast_mich_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Marengo Watershed Workshop WFL1 (Southeast Michigan Council of Governments.)

`government.usgis_southeast_mich_top1.get` · `GET /services/Marengo_Watershed_Workshop_WFL1/FeatureServer/110/query` · passed 3/3 live tests, ~106 ms

Marengo Watershed Workshop WFL1, published by Southeast Michigan Council of Governments.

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
  "action": "government.usgis_southeast_mich_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Administrative Boundary for Minnesota Point (Southeast Michigan Council of Go…

`government.usgis_southeast_mich_top2.get` · `GET /services/Administrative_Boundary_for_Minnesota_Point/FeatureServer/64/query` · passed 3/3 live tests, ~91 ms

Administrative Boundary for Minnesota Point, published by Southeast Michigan Council of Governments.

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
  "action": "government.usgis_southeast_mich_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Building Footprints MP (Southeast Michigan Council of Governments.)

`government.usgis_southeast_mich_top3.get` · `GET /services/Building_Footprints_MP/FeatureServer/144/query` · passed 3/3 live tests, ~54 ms

Building footprints on Minnesota Point.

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
  "action": "government.usgis_southeast_mich_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Southeast Michigan Council of Gover…

`government.usgis_southeast_mich_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~41 ms

Get rows from any data layer published by Southeast Michigan Council of Governments.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Marengo_Watershed_Workshop_WFL1"` |
| `layer` | yes | integer | `110` |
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
  "action": "government.usgis_southeast_mich_rows.get",
  "inputs": {
    "service": "Marengo_Watershed_Workshop_WFL1",
    "layer": 110,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

