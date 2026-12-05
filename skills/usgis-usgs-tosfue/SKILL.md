# USGS

Public records and map data published by USGS in the United States: Kentucky County Polygons, DOW 305b Assessed Streams Parameters Sources, County.

- **Category:** government
- **Website:** https://services.arcgis.com/TosFUe3nXUAksqSj/arcgis/rest/services
- **API:** https://services.arcgis.com/TosFUe3nXUAksqSj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USGS

`government.usgis_usgs_tosfue_services.list` · `GET /services` · passed 3/3 live tests, ~536 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usgs_tosfue_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County (USGS)

`government.usgis_usgs_tosfue_top3.get` · `GET /services/County/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Kentucky's master county boundary file for use within GIS and CAD environments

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
  "action": "government.usgis_usgs_tosfue_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Kentucky_County_Polygons/FeatureServer/0/query`: failed live test: site returned an error
- `/services/DOW_305b_Assessed_Streams_Parameters_Sources/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

