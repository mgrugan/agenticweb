# SFWMD Geospatial Services

Public records and map data published by SFWMD Geospatial Services in the United States: SFWMD Horizontal and Vertical Control / Benchmarks, Land Resources Python Elimination Survey Lands, DBHYDRO Monitoring Stations.

- **Category:** government
- **Website:** https://geoweb.sfwmd.gov/agsext2/rest/services
- **API:** https://geoweb.sfwmd.gov/agsext2/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by SFWMD Geospatial Services

`government.usgis_geoweb_sfwmd_services.list` · `GET /services` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geoweb_sfwmd_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SFWMD Horizontal and Vertical Control / Benchmarks (SFWMD Geospatial Services)

`government.usgis_geoweb_sfwmd_top1.get` · `GET /services/LandSurveyAndControl/SurveyControl/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

This point feature class depicts locations of control set by the South Florida Water Management District (SFWMD) and provides associated attribution for this control throughout South Florida. This feature class is updated and maintained by SFWMD's Survey Section.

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
  "action": "government.usgis_geoweb_sfwmd_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Land Resources Python Elimination Survey Lands (SFWMD Geospatial Services)

`government.usgis_geoweb_sfwmd_top2.get` · `GET /services/PythonEliminationProgram/LR_PEP_SurveyLands/FeatureServer/0/query` · passed 3/3 live tests, ~933 ms

Python Elimination Program feature service showing lands where python hunting is allowed or restricted.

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
  "action": "government.usgis_geoweb_sfwmd_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DBHYDRO Monitoring Stations (SFWMD Geospatial Services)

`government.usgis_geoweb_sfwmd_top3.get` · `GET /services/MonitoringLocations/DBHYDRO_SiteStation/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

This dataset provides locations for hydrometeorologic and water quality monitoring throughout the South Florida Water Management District (SFWMD), including links to access time series data in the District’s DBHydro database.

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
  "action": "government.usgis_geoweb_sfwmd_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geoweb.sfwmd.gov.

