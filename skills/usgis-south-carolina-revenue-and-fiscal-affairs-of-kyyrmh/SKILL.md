# South Carolina Revenue and Fiscal Affairs Office

Public records and map data published by South Carolina Revenue and Fiscal Affairs Office in the United States: Municipal Boundaries in Kershaw County, Kershaw County Council 2021.

- **Category:** government
- **Website:** https://services6.arcgis.com/kyYrMHheB5jkAnFA/arcgis/rest/services
- **API:** https://services6.arcgis.com/kyYrMHheB5jkAnFA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by South Carolina Revenue and Fiscal Aff…

`government.usgis_south_carolina_services.list` · `GET /services` · passed 3/3 live tests, ~111 ms

List the map data services published by South Carolina Revenue and Fiscal Affairs Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_south_carolina_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal Boundaries in Kershaw County (South Carolina Revenue and Fiscal Aff…

`government.usgis_south_carolina_top1.get` · `GET /services/Municipal_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Municipal boundary polygons for Kershaw County, South Carolina.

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
  "action": "government.usgis_south_carolina_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Kershaw County Council 2021 (South Carolina Revenue and Fiscal Affairs Office)

`government.usgis_south_carolina_top2.get` · `GET /services/Kershaw_Council_2021/FeatureServer/13/query` · passed 3/3 live tests, ~88 ms

2021 Kershaw County Council District Boundaries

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
  "action": "government.usgis_south_carolina_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by South Carolina Revenue and Fiscal A…

`government.usgis_south_carolina_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

Get rows from any data layer published by South Carolina Revenue and Fiscal Affairs Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Municipal_Boundaries"` |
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
  "action": "government.usgis_south_carolina_rows.get",
  "inputs": {
    "service": "Municipal_Boundaries",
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

