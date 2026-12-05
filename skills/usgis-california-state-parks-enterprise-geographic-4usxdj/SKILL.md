# California State Parks: Enterprise Geographic Information Systems

Public records and map data published by California State Parks: Enterprise Geographic Information Systems in the United States: CA State Park Boundaries, Sonoma GP Basemap Layers.

- **Category:** government
- **Website:** https://services1.arcgis.com/4usxdjWKL0Lq9x6D/arcgis/rest/services
- **API:** https://services1.arcgis.com/4usxdjWKL0Lq9x6D/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California State Parks: Enterprise Ge…

`government.usgis_california_sta_services.list` · `GET /services` · passed 3/3 live tests, ~763 ms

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

### CA State Park Boundaries (California State Parks: Enterprise Geographic Infor…

`government.usgis_california_sta_top1.get` · `GET /services/CA_State_Park_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

Representation of the location of State Parks boundaries.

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

### Sonoma GP Basemap Layers (California State Parks: Enterprise Geographic Infor…

`government.usgis_california_sta_top2.get` · `GET /services/Sonoma_GP_Basemap_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Base map content for Sonoma GP Story Maps.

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
  "action": "government.usgis_california_sta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California State Parks: Enterprise …

`government.usgis_california_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

Get rows from any data layer published by California State Parks: Enterprise Geographic Information Systems

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CA_State_Park_Boundaries"` |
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
    "service": "CA_State_Park_Boundaries",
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

