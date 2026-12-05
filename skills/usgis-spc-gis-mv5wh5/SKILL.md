# SPC GIS

Public records and map data published by SPC GIS in the United States: Chamber of Commerce, Source Data, Parks.

- **Category:** government
- **Website:** https://services3.arcgis.com/MV5wh5WkCMqlwISp/arcgis/rest/services
- **API:** https://services3.arcgis.com/MV5wh5WkCMqlwISp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by SPC GIS

`government.usgis_spc_gis_mv5wh5_services.list` · `GET /services` · passed 3/3 live tests, ~398 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_spc_gis_mv5wh5_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Source Data (SPC GIS)

`government.usgis_spc_gis_mv5wh5_top2.get` · `GET /services/Source_Data/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Source data for SPC Broadband Connectivity Index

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
  "action": "government.usgis_spc_gis_mv5wh5_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parks (SPC GIS)

`government.usgis_spc_gis_mv5wh5_top3.get` · `GET /services/Parks/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Local, County, and State Parks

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
  "action": "government.usgis_spc_gis_mv5wh5_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Chamber_of_Commerce/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

