# City of Georgetown

Public records and map data published by City of Georgetown in the United States: Future Land Use Plan, City-Approved MUDs and PIDs.

- **Category:** government
- **Website:** https://gis.georgetowntexas.gov/arcgis/rest/services
- **API:** https://gis.georgetowntexas.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Georgetown

`government.usgis_gis_georgetown_services.list` · `GET /services` · passed 3/3 live tests, ~560 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_georgetown_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Future Land Use Plan (City of Georgetown)

`government.usgis_gis_georgetown_top1.get` · `GET /services/OpenData/OpenData_FeatureService/MapServer/0/query` · passed 3/3 live tests, ~124 ms

Detailed future land use designations for the City of Georgetown supporting urban planning and development.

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
  "action": "government.usgis_gis_georgetown_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City-Approved MUDs and PIDs (City of Georgetown)

`government.usgis_gis_georgetown_top2.get` · `GET /services/OpenData/OpenData_FeatureService/FeatureServer/0/query` · passed 3/3 live tests, ~730 ms

This service displays all city-approved Municipal Utility Districts (MUDs) and Public Improvement Districts (PIDs) within Georgetown, Texas, facilitating municipal planning and utility management.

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
  "action": "government.usgis_gis_georgetown_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.georgetowntexas.gov.

