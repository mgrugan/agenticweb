# Utilities and Infrastructure Department

Public records and map data published by Utilities and Infrastructure Department in the United States: 2020 Town Projects Online Data, 311 Active Tickets view, Cemeteries public.

- **Category:** government
- **Website:** https://services1.arcgis.com/b6kciy3dYoQmo0t3/arcgis/rest/services
- **API:** https://services1.arcgis.com/b6kciy3dYoQmo0t3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Utilities and Infrastructure Department

`government.usgis_utilities_and_services.list` · `GET /services` · passed 3/3 live tests, ~187 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_utilities_and_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2020 Town Projects Online Data (Utilities and Infrastructure Department)

`government.usgis_utilities_and_top1.get` · `GET /services/2020_Town_Projects_Online_Data/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Transportation Bond Projects, U & I Dept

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
  "action": "government.usgis_utilities_and_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cemeteries public (Utilities and Infrastructure Department)

`government.usgis_utilities_and_top3.get` · `GET /services/Cemeteries_public_4ec7d225fd7849fda49d8a31fbd9054c/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

A feature layer view used to share cemetery and gravesite data, and related burial and ownership information with the public.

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
  "action": "government.usgis_utilities_and_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Utilities and Infrastructure Depart…

`government.usgis_utilities_and_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~79 ms

Get rows from any data layer published by Utilities and Infrastructure Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2020_Town_Projects_Online_Data"` |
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
  "action": "government.usgis_utilities_and_rows.get",
  "inputs": {
    "service": "2020_Town_Projects_Online_Data",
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

## Not used

- `/services/311_Active_Tickets_view/FeatureServer/0/query`: failed live test: site returned an error

