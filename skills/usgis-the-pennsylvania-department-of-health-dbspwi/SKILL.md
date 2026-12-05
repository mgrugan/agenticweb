# The Pennsylvania Department of Health

Public records and map data published by The Pennsylvania Department of Health in the United States: Approved Nurse Aide Training Programs, PA Counties, Approved Nurse Aide Training Programs Map WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/dBSpWiMm4bd648G0/arcgis/rest/services
- **API:** https://services3.arcgis.com/dBSpWiMm4bd648G0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The Pennsylvania Department of Health

`government.usgis_the_pennsylvan_services.list` · `GET /services` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_pennsylvan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Approved Nurse Aide Training Programs (The Pennsylvania Department of Health)

`government.usgis_the_pennsylvan_top1.get` · `GET /services/Approved_Nurse_Aide_Training_Programs_by_County/FeatureServer/0/query` · passed 3/3 live tests, ~735 ms

Pennsylvania Department of Education (PDE) Approved Nurse Aide Training Programs by County; original data provided June 2024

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
  "action": "government.usgis_the_pennsylvan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PA Counties (The Pennsylvania Department of Health)

`government.usgis_the_pennsylvan_top2.get` · `GET /services/PA_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Pennsylvania County Boundaries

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
  "action": "government.usgis_the_pennsylvan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Approved Nurse Aide Training Programs Map WFL1 (The Pennsylvania Department o…

`government.usgis_the_pennsylvan_top3.get` · `GET /services/Approved_Nurse_Aide_Training_Programs_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Pennsylvania Department of Education (PDE) Approved Nurse Aide Training Programs Map showing the Approved Nurse Aide Training Programs available across the commonwealth including the program number, sponsor name, class type, location, number of program hours, and the name and phone for the program c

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
  "action": "government.usgis_the_pennsylvan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by The Pennsylvania Department of Health

`government.usgis_the_pennsylvan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Approved_Nurse_Aide_Training_Programs_by_County"` |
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
  "action": "government.usgis_the_pennsylvan_rows.get",
  "inputs": {
    "service": "Approved_Nurse_Aide_Training_Programs_by_County",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

