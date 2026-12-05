# Eastern Shore Regional GIS Cooperative

Public records and map data published by Eastern Shore Regional GIS Cooperative in the United States: Statewide Approved Boundary, Town of Berlin Arts and Entertainment WFL1, Statewide Working Current Boundary.

- **Category:** government
- **Website:** https://services1.arcgis.com/X3lKekbdaBmNjCHu/arcgis/rest/services
- **API:** https://services1.arcgis.com/X3lKekbdaBmNjCHu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Eastern Shore Regional GIS Cooperative

`government.usgis_eastern_shore_services.list` · `GET /services` · passed 3/3 live tests, ~590 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_eastern_shore_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Statewide Approved Boundary (Eastern Shore Regional GIS Cooperative)

`government.usgis_eastern_shore_top1.get` · `GET /services/Statewide_Approved_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Approved Critical Area Boundary (Statewide)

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
  "action": "government.usgis_eastern_shore_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Town of Berlin Arts and Entertainment WFL1 (Eastern Shore Regional GIS Cooper…

`government.usgis_eastern_shore_top2.get` · `GET /services/Town_of_Berlin_Arts_and_Entertainment_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

This project is funded by the TCCLES through MPRIF and RMC. This application was developed by the ESRGC for the Town of Berlin, Maryland with a focus on the Arts and Entertainment District.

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
  "action": "government.usgis_eastern_shore_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Statewide Working Current Boundary (Eastern Shore Regional GIS Cooperative)

`government.usgis_eastern_shore_top3.get` · `GET /services/Statewide_Working_Current_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Statewide Working Current Boundary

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
  "action": "government.usgis_eastern_shore_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Eastern Shore Regional GIS Cooperative

`government.usgis_eastern_shore_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Statewide_Approved_Boundary"` |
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
  "action": "government.usgis_eastern_shore_rows.get",
  "inputs": {
    "service": "Statewide_Approved_Boundary",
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

