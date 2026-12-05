# City of Fort Collins GIS

Public records and map data published by City of Fort Collins GIS in the United States: Natural Areas, BTWDPOINTS2, Chips Zone.

- **Category:** government
- **Website:** https://services1.arcgis.com/dLpFH5mwVvxSN4OE/arcgis/rest/services
- **API:** https://services1.arcgis.com/dLpFH5mwVvxSN4OE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Fort Collins GIS

`government.usgis_city_of_fort_c_services.list` · `GET /services` · passed 3/3 live tests, ~244 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_fort_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Natural Areas (City of Fort Collins GIS)

`government.usgis_city_of_fort_c_top1.get` · `GET /services/Natural_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Natural Areas for download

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
  "action": "government.usgis_city_of_fort_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BTWDPOINTS2 (City of Fort Collins GIS)

`government.usgis_city_of_fort_c_top2.get` · `GET /services/BTWDPOINTS2/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

Bike to work data host locations and related co-host data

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
  "action": "government.usgis_city_of_fort_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Chips Zone (City of Fort Collins GIS)

`government.usgis_city_of_fort_c_top3.get` · `GET /services/Chips_Zone/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

The State of Colorado has designated a geographical area within the City of Fort Collins as a CHIPS Zone. Eligible semiconductor companies of taxpayers engaged in semiconductor manufacturing located in the CHIPS Zone can access the following state income tax credits from the Enterprise Zone program:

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
  "action": "government.usgis_city_of_fort_c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Fort Collins GIS

`government.usgis_city_of_fort_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Natural_Areas"` |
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
  "action": "government.usgis_city_of_fort_c_rows.get",
  "inputs": {
    "service": "Natural_Areas",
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

