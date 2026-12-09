# enterprise-dev.gisdata.mn.gov

Public records and map data published by enterprise-dev.gisdata.mn.gov in the United States: Test Simplified Flightlines.

- **Category:** government
- **Website:** https://enterprise-dev.gisdata.mn.gov/aghost/rest/services
- **API:** https://enterprise-dev.gisdata.mn.gov/aghost/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by enterprise-dev.gisdata.mn.gov

`government.usgis_enterprise_gis_services.list` · `GET /services` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_enterprise_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Test Simplified Flightlines (enterprise-dev.gisdata.mn.gov)

`government.usgis_enterprise_gis_top1.get` · `GET /services/Test_Simplified_Flightlines/FeatureServer/0/query` · passed 3/3 live tests, ~1175 ms

A data product intended to provide temporal information related to Minnesota's second generation Lidar data collection. This project was primarily funded by Federal, State and County partners. For more about the project, see: https://www.mngeo.state.mn.us/chouse/elevation/lidar.html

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
  "action": "government.usgis_enterprise_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by enterprise-dev.gisdata.mn.gov

`government.usgis_enterprise_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Test_Simplified_Flightlines"` |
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
  "action": "government.usgis_enterprise_gis_rows.get",
  "inputs": {
    "service": "Test_Simplified_Flightlines",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://enterprise-dev.gisdata.mn.gov.

