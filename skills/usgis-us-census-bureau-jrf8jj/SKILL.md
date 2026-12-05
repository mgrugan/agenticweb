# US Census Bureau

Public records and map data published by US Census Bureau in the United States: USGS Topographic Quadrangles at WMAs, OLAP FY22 Public, Public WMA Boundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/jRf8jjFwxedITdFe/arcgis/rest/services
- **API:** https://services1.arcgis.com/jRf8jjFwxedITdFe/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_census_bure_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### USGS Topographic Quadrangles at WMAs (US Census Bureau)

`government.usgis_us_census_bure_top1.get` · `GET /services/WMA_USGS_Topographic_Quadrangles_PublicView/FeatureServer/0/query` · passed 3/3 live tests, ~264 ms

USGS Topographic Maps for Quadrangles overlapping WMA Boundaries. 1:24,000 (7.5 x 7.5 minute) Maps. Public View (Hosted) filters out unused Quadrangles.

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
  "action": "government.usgis_us_census_bure_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OLAP FY22 Public (US Census Bureau)

`government.usgis_us_census_bure_top2.get` · `GET /services/OLAP_FY22_Public/FeatureServer/1/query` · passed 3/3 live tests, ~189 ms

OLAP Data with Domains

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
  "action": "government.usgis_us_census_bure_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public WMA Boundaries (US Census Bureau)

`government.usgis_us_census_bure_top3.get` · `GET /services/Public_WMA_Boundaries/FeatureServer/1/query` · passed 3/3 live tests, ~87 ms

Snapshot of WMA Boundaries' Dataset from November 17, 2026. Created in an effort to speed up the rendering time of ODWC's Online Maps. This update refined the borders of a portion of the SE.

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
  "action": "government.usgis_us_census_bure_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by US Census Bureau

`government.usgis_us_census_bure_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WMA_USGS_Topographic_Quadrangles_PublicView"` |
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
  "action": "government.usgis_us_census_bure_rows.get",
  "inputs": {
    "service": "WMA_USGS_Topographic_Quadrangles_PublicView",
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

