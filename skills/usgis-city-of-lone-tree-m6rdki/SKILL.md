# City of Lone Tree

Public records and map data published by City of Lone Tree in the United States: Municipal Boundary Mask, CherryCreekBasin.

- **Category:** government
- **Website:** https://services7.arcgis.com/M6RDkiPo9JtEo7N6/arcgis/rest/services
- **API:** https://services7.arcgis.com/M6RDkiPo9JtEo7N6/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Lone Tree

`government.usgis_city_of_lone_t_services.list` · `GET /services` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_lone_t_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal Boundary Mask (City of Lone Tree)

`government.usgis_city_of_lone_t_top1.get` · `GET /services/LT_Mask/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

Masks entire state of Colorado outside Lone Tree municipal boundary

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
  "action": "government.usgis_city_of_lone_t_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CherryCreekBasin (City of Lone Tree)

`government.usgis_city_of_lone_t_top2.get` · `GET /services/CherryCreekBasin/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Cherry Creek Basin boundary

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
  "action": "government.usgis_city_of_lone_t_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Lone Tree

`government.usgis_city_of_lone_t_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LT_Mask"` |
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
  "action": "government.usgis_city_of_lone_t_rows.get",
  "inputs": {
    "service": "LT_Mask",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

