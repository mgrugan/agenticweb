# California State Parks: Enterprise Geographic Information Systems

Public records and map data published by California State Parks: Enterprise Geographic Information Systems in the United States: Click able Layers, Park Boundaries, Park Entry Points.

- **Category:** government
- **Website:** https://services2.arcgis.com/AhxrK3F6WM8ECvDi/arcgis/rest/services
- **API:** https://services2.arcgis.com/AhxrK3F6WM8ECvDi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California State Parks: Enterprise Ge…

`government.usgis_california_sta_services.list` · `GET /services` · passed 3/3 live tests, ~3555 ms

List the map data services published by California State Parks: Enterprise Geographic Information Systems

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Click able Layers (California State Parks: Enterprise Geographic Information …

`government.usgis_california_sta_top1.get` · `GET /services/Click_able_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

Click able Layers, published by California State Parks: Enterprise Geographic Information Systems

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
  "action": "government.usgis_california_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Park Entry Points (California State Parks: Enterprise Geographic Information …

`government.usgis_california_sta_top3.get` · `GET /services/ParkEntryPoints/FeatureServer/2/query` · passed 3/3 live tests, ~93 ms

Authoritative hosted feature layer representing California State Parks park entry point locations, including basic access, park unit, address, and related reference information. This layer supports public-facing maps, internal planning, visitor orientation, and statewide park access mapping.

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
  "action": "government.usgis_california_sta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California State Parks: Enterprise …

`government.usgis_california_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by California State Parks: Enterprise Geographic Information Systems

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Click_able_Layers"` |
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
  "action": "government.usgis_california_sta_rows.get",
  "inputs": {
    "service": "Click_able_Layers",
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

## Not used

- `/services/ParkBoundaries/FeatureServer/0/query`: failed live test: site returned an error

