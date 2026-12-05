# Office of Local Government

Public records and map data published by Office of Local Government in the United States: Redistricting Address Lookup, Comptroller Cities, OREA Dashboard.

- **Category:** government
- **Website:** https://services2.arcgis.com/63Ka7QbNqm4NLbeo/arcgis/rest/services
- **API:** https://services2.arcgis.com/63Ka7QbNqm4NLbeo/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Office of Local Government

`government.usgis_office_of_loca_services.list` · `GET /services` · passed 3/3 live tests, ~460 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_office_of_loca_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Redistricting Address Lookup (Office of Local Government)

`government.usgis_office_of_loca_top1.get` · `GET /services/Redistricting_Address_Lookup/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

Redistricting 2020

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
  "action": "government.usgis_office_of_loca_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Comptroller Cities (Office of Local Government)

`government.usgis_office_of_loca_top2.get` · `GET /services/Comptroller_Cities/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Comptroller Cities, published by Office of Local Government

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
  "action": "government.usgis_office_of_loca_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OREA Dashboard (Office of Local Government)

`government.usgis_office_of_loca_top3.get` · `GET /services/OREA_Dashboard/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

OREA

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
  "action": "government.usgis_office_of_loca_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Office of Local Government

`government.usgis_office_of_loca_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Redistricting_Address_Lookup"` |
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
  "action": "government.usgis_office_of_loca_rows.get",
  "inputs": {
    "service": "Redistricting_Address_Lookup",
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

