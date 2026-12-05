# Department of City Planning.

Public records and map data published by Department of City Planning. in the United States: FDOT Truck Analysis 4SM WFL1, Alt A1 120624, TennDOT Truck Parking Service Area WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/7ZWi1K9jN4pVNWq3/arcgis/rest/services
- **API:** https://services.arcgis.com/7ZWi1K9jN4pVNWq3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~553 ms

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

### FDOT Truck Analysis 4SM WFL1 (Department of City Planning.)

`government.usgis_department_of_top1.get` · `GET /services/FDOT_Truck_Analysis_4SM_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~108 ms

Extracted and processed data for the FDOT truck parking study analysis that focuses on D1, partially D2 and D3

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

### Alt A1 120624 (Department of City Planning.)

`government.usgis_department_of_top2.get` · `GET /services/Alt_A1_120624/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

Alt A1 120624, published by Department of City Planning.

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

### TennDOT Truck Parking Service Area WFL1 (Department of City Planning.)

`government.usgis_department_of_top3.get` · `GET /services/TennDOT___Truck_Parking_Service_Area_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

TennDOT Truck Parking Service Area WFL1, published by Department of City Planning.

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

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~65 ms

Get rows from any data layer published by Department of City Planning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FDOT_Truck_Analysis_4SM_WFL1"` |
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
  "action": "government.usgis_department_of_rows.get",
  "inputs": {
    "service": "FDOT_Truck_Analysis_4SM_WFL1",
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

