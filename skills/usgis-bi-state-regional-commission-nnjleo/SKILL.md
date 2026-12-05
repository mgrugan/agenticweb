# Bi-State Regional Commission

Public records and map data published by Bi-State Regional Commission in the United States: Geneseo Zoning Data, Quad Cities Transit Routes, Enterprise Zones WFL1.

- **Category:** government
- **Website:** https://services6.arcgis.com/nNJLeOqxAgP4H4UY/arcgis/rest/services
- **API:** https://services6.arcgis.com/nNJLeOqxAgP4H4UY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bi-State Regional Commission

`government.usgis_bi_state_regio_services.list` · `GET /services` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bi_state_regio_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Geneseo Zoning Data (Bi-State Regional Commission)

`government.usgis_bi_state_regio_top1.get` · `GET /services/Geneseo_Zoning_Map_WFL1/FeatureServer/19/query` · passed 3/3 live tests, ~432 ms

Geneseo, IL Zoning Web Map. Last updated 05/14/2026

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
  "action": "government.usgis_bi_state_regio_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Quad Cities Transit Routes (Bi-State Regional Commission)

`government.usgis_bi_state_regio_top2.get` · `GET /services/Quad_Cities_Transit_Routes/FeatureServer/1/query` · passed 3/3 live tests, ~78 ms

Geometry of transit routes in the Quad Cities.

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
  "action": "government.usgis_bi_state_regio_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Enterprise Zones WFL1 (Bi-State Regional Commission)

`government.usgis_bi_state_regio_top3.get` · `GET /services/Enterprise_Zones_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Henry County Enterprise Zone web map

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
  "action": "government.usgis_bi_state_regio_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bi-State Regional Commission

`government.usgis_bi_state_regio_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~28 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Geneseo_Zoning_Map_WFL1"` |
| `layer` | yes | integer | `19` |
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
  "action": "government.usgis_bi_state_regio_rows.get",
  "inputs": {
    "service": "Geneseo_Zoning_Map_WFL1",
    "layer": 19,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

