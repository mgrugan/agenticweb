# NYS Office of Information Technology Services GIS Program Office (GPO)

Public records and map data published by NYS Office of Information Technology Services GIS Program Office (GPO) in the United States: NYS Counties, Transportation Infrastructure of STC Region WFL1, Fiber Route.

- **Category:** government
- **Website:** https://services2.arcgis.com/qO6xd1V1VbSyViir/arcgis/rest/services
- **API:** https://services2.arcgis.com/qO6xd1V1VbSyViir/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Office of Information Technology …

`government.usgis_nys_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~877 ms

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

### Transportation Infrastructure of STC Region WFL1 (NYS Office of Information T…

`government.usgis_nys_office_of_top2.get` · `GET /services/Transportation_Infrastructure_of_STC_Region_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~210 ms

This map shows all major roads (Interstate, State, and County), rail, airports/airfields, heliports, and public transit routes that run through the counties of Chemung, Schuyler, and Steuben.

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

### Fiber Route (NYS Office of Information Technology Services GIS Program Office…

`government.usgis_nys_office_of_top3.get` · `GET /services/Fiber_Route/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

STN Fiber to the Home (FTTH) Route layer for the Town of Nichols, NY.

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

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Counties_Shoreline/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

