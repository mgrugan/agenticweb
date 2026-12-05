# fcgis.frederickcountymd.gov

Public records and map data published by fcgis.frederickcountymd.gov in the United States: Frederick County Fire Station Locations, Frederick County Bridges Inventory, Frederick County Address Points.

- **Category:** government
- **Website:** https://fcgis.frederickcountymd.gov/server_pub/rest/services
- **API:** https://fcgis.frederickcountymd.gov/server_pub/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by fcgis.frederickcountymd.gov

`government.usgis_fcgis_frederic_services.list` · `GET /services` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fcgis_frederic_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Frederick County Fire Station Locations (fcgis.frederickcountymd.gov)

`government.usgis_fcgis_frederic_top1.get` · `GET /services/PublicSafety/FireAreas/MapServer/0/query` · passed 3/3 live tests, ~363 ms

Spatial data detailing fire station locations and attributes within Frederick County, Maryland, to support emergency response and public safety management.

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
  "action": "government.usgis_fcgis_frederic_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Frederick County Bridges Inventory (fcgis.frederickcountymd.gov)

`government.usgis_fcgis_frederic_top2.get` · `GET /services/DPW/Bridges/MapServer/0/query` · passed 3/3 live tests, ~254 ms

Detailed geospatial data of bridges in Frederick County, Maryland, including structural, historical, and maintenance information to support transportation and infrastructure management.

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
  "action": "government.usgis_fcgis_frederic_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Frederick County Address Points (fcgis.frederickcountymd.gov)

`government.usgis_fcgis_frederic_top3.get` · `GET /services/Basemap/Addresses/MapServer/0/query` · passed 3/3 live tests, ~61 ms

Detailed address points dataset for Frederick County, Maryland, providing comprehensive locational and administrative address information for use in planning, emergency response, and property management.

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
  "action": "government.usgis_fcgis_frederic_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://fcgis.frederickcountymd.gov.

