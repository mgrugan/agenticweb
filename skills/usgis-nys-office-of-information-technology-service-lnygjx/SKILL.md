# NYS Office of Information Technology Services GIS Program Office (GPO)

Public records and map data published by NYS Office of Information Technology Services GIS Program Office (GPO) in the United States: Cascade Welcome Center FINAL WFL1, OIL WELL PLACEMENTS WFL1, Town Overviews.

- **Category:** government
- **Website:** https://services2.arcgis.com/LNyGjxxQBXWW0vo0/arcgis/rest/services
- **API:** https://services2.arcgis.com/LNyGjxxQBXWW0vo0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Office of Information Technology …

`government.usgis_nys_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~6559 ms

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

### Cascade Welcome Center FINAL WFL1 (NYS Office of Information Technology Servi…

`government.usgis_nys_office_of_top1.get` · `GET /services/Cascade_Welcome_Center_FINAL_WFL1/FeatureServer/67/query` · passed 3/3 live tests, ~211 ms

Final Upload of the Trail Map for the Cascade Welcome Center Project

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

### OIL WELL PLACEMENTS WFL1 (NYS Office of Information Technology Services GIS P…

`government.usgis_nys_office_of_top2.get` · `GET /services/OIL_WELL_PLACEMENTS_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

This "Oil Well Placement" map focuses on identifying suitable locations for oil well placement. The map is designed to provide information on factors such as geological data, environmental data, infrastructure data and risk analysis, to help identify areas where oil drilling may be feasible and safe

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

### Town Overviews (NYS Office of Information Technology Services GIS Program Off…

`government.usgis_nys_office_of_top3.get` · `GET /services/Town_Overviews/FeatureServer/0/query` · passed 3/3 live tests, ~181 ms

Town Overviews, published by NYS Office of Information Technology Services GIS Program Office (GPO)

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

`government.usgis_nys_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~74 ms

Get rows from any data layer published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Cascade_Welcome_Center_FINAL_WFL1"` |
| `layer` | yes | integer | `67` |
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
    "service": "Cascade_Welcome_Center_FINAL_WFL1",
    "layer": 67,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

