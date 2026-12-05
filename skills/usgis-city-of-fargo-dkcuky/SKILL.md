# City of Fargo

Public records and map data published by City of Fargo in the United States: RoadClosures public, FPDBoundaryAreas, Fargo Boundaries.

- **Category:** government
- **Website:** https://services.arcgis.com/dKCUKytYmSPPFPqX/arcgis/rest/services
- **API:** https://services.arcgis.com/dKCUKytYmSPPFPqX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Fargo

`government.usgis_city_of_fargo_services.list` · `GET /services` · passed 3/3 live tests, ~214 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_fargo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadClosures public (City of Fargo)

`government.usgis_city_of_fargo_top1.get` · `GET /services/RoadClosures_public_240ce519f2f44db59f088ca3ce7db255/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

A public feature layer view used to share current, planned, and past road blocks, closures, and detour routes.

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
  "action": "government.usgis_city_of_fargo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FPDBoundaryAreas (City of Fargo)

`government.usgis_city_of_fargo_top2.get` · `GET /services/FPDBoundaryAreas/FeatureServer/82/query` · passed 3/3 live tests, ~132 ms

FPDBoundaryAreas, published by City of Fargo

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
  "action": "government.usgis_city_of_fargo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fargo Boundaries (City of Fargo)

`government.usgis_city_of_fargo_top3.get` · `GET /services/Fargo_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

Fargo Boundaries, published by City of Fargo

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
  "action": "government.usgis_city_of_fargo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Fargo

`government.usgis_city_of_fargo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RoadClosures_public_240ce519f2f44db59f088ca3ce7db255"` |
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
  "action": "government.usgis_city_of_fargo_rows.get",
  "inputs": {
    "service": "RoadClosures_public_240ce519f2f44db59f088ca3ce7db255",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

