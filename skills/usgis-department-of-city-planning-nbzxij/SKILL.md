# Department of City Planning.

Public records and map data published by Department of City Planning. in the United States: New York Borough Boundary, OCS A 0538 utm, Pinelands National Reserve.

- **Category:** government
- **Website:** https://services7.arcgis.com/NbZxijYF6JgLi4dp/arcgis/rest/services
- **API:** https://services7.arcgis.com/NbZxijYF6JgLi4dp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~492 ms

List the map data services published by Department of City Planning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_department_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### New York Borough Boundary (Department of City Planning.)

`government.usgis_department_of_top1.get` · `GET /services/New_York_Borough_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

These districts were created by the Department of City Planning to aid city agencies in administering public services.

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
  "action": "government.usgis_department_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OCS A 0538 utm (Department of City Planning.)

`government.usgis_department_of_top2.get` · `GET /services/OCS_A_0538_utm/FeatureServer/3/query` · passed 3/3 live tests, ~154 ms

All blocks for each lease have been dissolved by Lease No. to create outline polygons of Active Renewable Leases managed by BOEM. Currently active leases and grants include: Commercial Leases: Rhode Island / Massachusetts (RIMA), Rhode Island, Massachusetts, New York, Delaware, Maryland, New Jersey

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
  "action": "government.usgis_department_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Pinelands National Reserve (Department of City Planning.)

`government.usgis_department_of_top3.get` · `GET /services/Pinelands_National_Reserve/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

The New Jersey Pinelands Management Areas divides the Pinelands area (state and federal) into sub-areas each area having different regulations with regard to development density and permitted uses, providing the foundation for municipal zoning. The layer represents the official boundaries as outlin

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
  "action": "government.usgis_department_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Department of City Planning

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~702 ms

Get rows from any data layer published by Department of City Planning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"New_York_Borough_Boundary"` |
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
  "action": "government.usgis_department_of_rows.get",
  "inputs": {
    "service": "New_York_Borough_Boundary",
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

