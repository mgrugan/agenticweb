# Greensboro GIS Division

Public records and map data published by Greensboro GIS Division in the United States: GDOT City Assets, GSO Near Me - Points - Feature Layer, PE Complaint Survey.

- **Category:** government
- **Website:** https://services1.arcgis.com/A7KFW0gHh8qBaXk3/arcgis/rest/services
- **API:** https://services1.arcgis.com/A7KFW0gHh8qBaXk3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### GDOT City Assets (Greensboro GIS Division)

`government.usgis_greensboro_gis_top1.get` · `GET /services/GDOT_City_Assets/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

Locations of City-maintained, non-highway snow removal locations that will be added to the interactive snow map.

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
  "action": "government.usgis_greensboro_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GSO Near Me - Points - Feature Layer (Greensboro GIS Division)

`government.usgis_greensboro_gis_top2.get` · `GET /services/GSONearMe_Points/FeatureServer/24/query` · passed 3/3 live tests, ~122 ms

GSO Near Me - Points - Feature Layer, published by Greensboro GIS Division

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
  "action": "government.usgis_greensboro_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PE Complaint Survey (Greensboro GIS Division)

`government.usgis_greensboro_gis_top3.get` · `GET /services/survey123_f7db48abf3584e2f82fcf1a63f83cb9a/FeatureServer/0/query` · passed 3/3 live tests, ~243 ms

Complaints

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
  "action": "government.usgis_greensboro_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Greensboro GIS Division

`government.usgis_greensboro_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GDOT_City_Assets"` |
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
  "action": "government.usgis_greensboro_gis_rows.get",
  "inputs": {
    "service": "GDOT_City_Assets",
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

- `/services`: failed live test: unstable response shape

