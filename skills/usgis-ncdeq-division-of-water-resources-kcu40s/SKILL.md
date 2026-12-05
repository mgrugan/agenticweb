# NCDEQ - Division of Water Resources

Public records and map data published by NCDEQ - Division of Water Resources in the United States: Major NC River Basins, NC Surface Water Classifications, RulesData1.

- **Category:** government
- **Website:** https://services2.arcgis.com/kCu40SDxsCGcuUWO/arcgis/rest/services
- **API:** https://services2.arcgis.com/kCu40SDxsCGcuUWO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NCDEQ - Division of Water Resources

`government.usgis_ncdeq_division_services.list` · `GET /services` · passed 3/3 live tests, ~3886 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ncdeq_division_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NC Surface Water Classifications (NCDEQ - Division of Water Resources)

`government.usgis_ncdeq_division_top2.get` · `GET /services/SurfaceWaterClassifications/FeatureServer/0/query` · passed 3/3 live tests, ~61 ms

North Carolina Surface Water Classifications as of 05/25/2016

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
  "action": "government.usgis_ncdeq_division_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RulesData1 (NCDEQ - Division of Water Resources)

`government.usgis_ncdeq_division_top3.get` · `GET /services/RulesData1/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

Rules Data 1 Group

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
  "action": "government.usgis_ncdeq_division_top3.get",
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

- `/services/Major_Basins/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

