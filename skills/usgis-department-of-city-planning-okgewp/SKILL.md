# Department of City Planning.

Public records and map data published by Department of City Planning. in the United States: MTA Subway Routes & Stops, NYC Ferry Routes and Landings (Existing Only), NYC Borough Boundaries.

- **Category:** government
- **Website:** https://services5.arcgis.com/OKgEWPlJhc3vFb8C/arcgis/rest/services
- **API:** https://services5.arcgis.com/OKgEWPlJhc3vFb8C/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~223 ms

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

### MTA Subway Routes & Stops (Department of City Planning.)

`government.usgis_department_of_top1.get` · `GET /services/MTA_Subway_Routes_Stops/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

This line layer was created from the GTFS data feeds from the Metropolitan Transportation Authority (MTA) to represent the MTA NYC Transit Subway routes. A python script was written to take the data files as input, process and save them as a spatial layer in the local state plane coordinate referenc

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

### NYC Ferry Routes and Landings (Existing Only) (Department of City Planning.)

`government.usgis_department_of_top2.get` · `GET /services/NYC_Ferry_Routes_and_Landings/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

NYC Ferry Routes and Landings (Existing Only), published by Department of City Planning.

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

### NYC Borough Boundaries (Department of City Planning.)

`government.usgis_department_of_top3.get` · `GET /services/NYC_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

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

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Department of City Planning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MTA_Subway_Routes_Stops"` |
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
    "service": "MTA_Subway_Routes_Stops",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

