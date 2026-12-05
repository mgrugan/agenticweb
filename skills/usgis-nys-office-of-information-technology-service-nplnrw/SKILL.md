# NYS Office of Information Technology Services GIS Program Office (GPO)

Public records and map data published by NYS Office of Information Technology Services GIS Program Office (GPO) in the United States: East Buffalo Food Dashboard WFL2, East Buffalo Food Dashboard WFL4, People WFL5.

- **Category:** government
- **Website:** https://services1.arcgis.com/npLnRW3gAaK3foIj/arcgis/rest/services
- **API:** https://services1.arcgis.com/npLnRW3gAaK3foIj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Office of Information Technology …

`government.usgis_nys_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~1275 ms

List the map data services published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### East Buffalo Food Dashboard WFL2 (NYS Office of Information Technology Servic…

`government.usgis_nys_office_of_top1.get` · `GET /services/East_Buffalo_Food_Dashboard_WFL2/FeatureServer/4/query` · passed 3/3 live tests, ~96 ms

East Buffalo Food Dashboard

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
  "action": "government.usgis_nys_office_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### East Buffalo Food Dashboard WFL4 (NYS Office of Information Technology Servic…

`government.usgis_nys_office_of_top2.get` · `GET /services/East_Buffalo_Food_Dashboard_WFL4/FeatureServer/17/query` · passed 3/3 live tests, ~124 ms

East Buffalo Food Dashboard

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
  "action": "government.usgis_nys_office_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### People WFL5 (NYS Office of Information Technology Services GIS Program Office…

`government.usgis_nys_office_of_top3.get` · `GET /services/People_WFL5/FeatureServer/13/query` · passed 3/3 live tests, ~127 ms

Acquisition Preparation and Eating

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
  "action": "government.usgis_nys_office_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS Office of Information Technolog…

`government.usgis_nys_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~71 ms

Get rows from any data layer published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"East_Buffalo_Food_Dashboard_WFL2"` |
| `layer` | yes | integer | `4` |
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
  "action": "government.usgis_nys_office_of_rows.get",
  "inputs": {
    "service": "East_Buffalo_Food_Dashboard_WFL2",
    "layer": 4,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

