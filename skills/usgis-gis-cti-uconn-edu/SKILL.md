# gis.cti.uconn.edu

Public records and map data published by gis.cti.uconn.edu in the United States: Wrong Way Crashes, Car Seat Crashes, School Bus Crashes.

- **Category:** government
- **Website:** https://gis.cti.uconn.edu/arcgis/rest/services
- **API:** https://gis.cti.uconn.edu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.cti.uconn.edu

`government.usgis_gis_cti_uconn_services.list` · `GET /services` · passed 3/3 live tests, ~122 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cti_uconn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wrong Way Crashes (gis.cti.uconn.edu)

`government.usgis_gis_cti_uconn_top1.get` · `GET /services/Crash_Dashboards/Wrong_Way/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Wrong Way related Connecticut crashes 2015 to present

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
  "action": "government.usgis_gis_cti_uconn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Car Seat Crashes (gis.cti.uconn.edu)

`government.usgis_gis_cti_uconn_top2.get` · `GET /services/Crash_Dashboards/Car_Seat/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Car seat crashes in CT from 2015 to present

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
  "action": "government.usgis_gis_cti_uconn_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cti.uconn.edu.

## Not used

- `/services/Crash_Dashboards/School_Bus/FeatureServer/0/query`: failed live test: timeout

