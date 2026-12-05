# City of Greater Sudbury

Public records and map data published by City of Greater Sudbury in the United States: Zoning Maps for Web AGOL Test3, Land Use and Boundaries, Ward Boundaries.

- **Category:** government
- **Website:** https://services.arcgis.com/q3mIlR87lZlZsds3/arcgis/rest/services
- **API:** https://services.arcgis.com/q3mIlR87lZlZsds3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Greater Sudbury

`government.usgis_city_of_greate_services.list` · `GET /services` · passed 3/3 live tests, ~475 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_greate_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning Maps for Web AGOL Test3 (City of Greater Sudbury)

`government.usgis_city_of_greate_top1.get` · `GET /services/Zoning_Maps_for_Web_AGOL_Test3/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

Zoning boundaries and information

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
  "action": "government.usgis_city_of_greate_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Land Use and Boundaries (City of Greater Sudbury)

`government.usgis_city_of_greate_top2.get` · `GET /services/Land_Use_and_Boundaries_view/FeatureServer/1/query` · passed 3/3 live tests, ~120 ms

Land Use and Boundaries, published by City of Greater Sudbury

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
  "action": "government.usgis_city_of_greate_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ward Boundaries (City of Greater Sudbury)

`government.usgis_city_of_greate_top3.get` · `GET /services/Ward_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

City of Greater Sudbury municipal Ward Boundaries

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
  "action": "government.usgis_city_of_greate_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Greater Sudbury

`government.usgis_city_of_greate_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning_Maps_for_Web_AGOL_Test3"` |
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
  "action": "government.usgis_city_of_greate_rows.get",
  "inputs": {
    "service": "Zoning_Maps_for_Web_AGOL_Test3",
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

