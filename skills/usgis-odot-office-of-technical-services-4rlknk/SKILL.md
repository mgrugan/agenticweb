# ODOT Office of Technical Services

Public records and map data published by ODOT Office of Technical Services in the United States: OhioCities, Lexington TN Pavement.

- **Category:** government
- **Website:** https://services6.arcgis.com/4rLKnK666kgOhEj4/arcgis/rest/services
- **API:** https://services6.arcgis.com/4rLKnK666kgOhEj4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT Office of Technical Services

`government.usgis_odot_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~493 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_odot_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OhioCities (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top1.get` · `GET /services/OhioCities/FeatureServer/105/query` · passed 3/3 live tests, ~111 ms

Boundaries of cities, towns, and villages in Ohio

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
  "action": "government.usgis_odot_office_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lexington TN Pavement (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top2.get` · `GET /services/Lexington_TN_Pavement/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Lexington Tennessee Pavement Management Dashboard for Development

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
  "action": "government.usgis_odot_office_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ODOT Office of Technical Services

`government.usgis_odot_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~713 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OhioCities"` |
| `layer` | yes | integer | `105` |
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
  "action": "government.usgis_odot_office_of_rows.get",
  "inputs": {
    "service": "OhioCities",
    "layer": 105,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

