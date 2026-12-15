# U.S. Department of Housing and Urban Development

Public records and map data published by U.S. Department of Housing and Urban Development in the United States: Colonias Communities, Arizona Formula Area Geography WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/VTyQ9soqVukalItT/arcgis/rest/services
- **API:** https://services.arcgis.com/VTyQ9soqVukalItT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Department of Housing and Urban …

`government.usgis_u_s_department_services.list` · `GET /services` · passed 3/3 live tests, ~600 ms

List the map data services published by U.S. Department of Housing and Urban Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_department_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Colonias Communities (U.S. Department of Housing and Urban Development)

`government.usgis_u_s_department_top1.get` · `GET /services/COLONIAS_COMMUNITIES/FeatureServer/2/query` · passed 3/3 live tests, ~62 ms

This service denotes the locations of colonias communities as defined in Section 916 of the Cranston-Gonzalez National Affordable Housing Act of 1990. In order to better serve colonia residents, the National Affordable Housing Act of 1990 (as amended) included Section 916 which called for the border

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
  "action": "government.usgis_u_s_department_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arizona Formula Area Geography WFL1 (U.S. Department of Housing and Urban Dev…

`government.usgis_u_s_department_top2.get` · `GET /services/Arizona_Formula_Area_Geography_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

Formula Area Geography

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
  "action": "government.usgis_u_s_department_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Department of Housing and Urba…

`government.usgis_u_s_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~4 ms

Get rows from any data layer published by U.S. Department of Housing and Urban Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COLONIAS_COMMUNITIES"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_u_s_department_rows.get",
  "inputs": {
    "service": "COLONIAS_COMMUNITIES",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

