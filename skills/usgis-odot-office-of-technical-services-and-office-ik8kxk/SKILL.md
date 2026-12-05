# ODOT Office of Technical Services and Office of Structural Engineering

Public records and map data published by ODOT Office of Technical Services and Office of Structural Engineering in the United States: Greene County Boundary, BridgeSpecialConditions, BridgeInventory.

- **Category:** government
- **Website:** https://services6.arcgis.com/ik8KxKYLKpzUeLsM/arcgis/rest/services
- **API:** https://services6.arcgis.com/ik8KxKYLKpzUeLsM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT Office of Technical Services and…

`government.usgis_odot_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~663 ms

List the map data services published by ODOT Office of Technical Services and Office of Structural Engineering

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

### Greene County Boundary (ODOT Office of Technical Services and Office of Struc…

`government.usgis_odot_office_of_top1.get` · `GET /services/Greene_County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Boundary of Greene County, Ohio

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

### BridgeSpecialConditions (ODOT Office of Technical Services and Office of Stru…

`government.usgis_odot_office_of_top2.get` · `GET /services/BridgeSpecialConditions/FeatureServer/0/query` · passed 3/3 live tests, ~568 ms

Special Bridge Conditions in Greene County, Ohio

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

### BridgeInventory (ODOT Office of Technical Services and Office of Structural E…

`government.usgis_odot_office_of_top3.get` · `GET /services/BridgeInventory/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

Location and Information for Structures in Greene County, Ohio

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
  "action": "government.usgis_odot_office_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ODOT Office of Technical Services a…

`government.usgis_odot_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~1119 ms

Get rows from any data layer published by ODOT Office of Technical Services and Office of Structural Engineering

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Greene_County_Boundary"` |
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
  "action": "government.usgis_odot_office_of_rows.get",
  "inputs": {
    "service": "Greene_County_Boundary",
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

