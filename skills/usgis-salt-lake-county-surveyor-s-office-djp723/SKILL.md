# Salt Lake County Surveyor's Office

Public records and map data published by Salt Lake County Surveyor's Office in the United States: CountyOwnership September2017, Precincts2026 Lookup, PLSS Sections New.

- **Category:** government
- **Website:** https://services1.arcgis.com/DJP723NX3ukQ2LtF/arcgis/rest/services
- **API:** https://services1.arcgis.com/DJP723NX3ukQ2LtF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### CountyOwnership September2017 (Salt Lake County Surveyor's Office)

`government.usgis_salt_lake_coun_top1.get` · `GET /services/CountyOwnership_September2017/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Public ownership in Salt Lake County, August 24, 2019.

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
  "action": "government.usgis_salt_lake_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Precincts2026 Lookup (Salt Lake County Surveyor's Office)

`government.usgis_salt_lake_coun_top2.get` · `GET /services/Precincts2023_Lookup20230323/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Precinct layer that includes the name and contact information for every elected official.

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
  "action": "government.usgis_salt_lake_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PLSS Sections New (Salt Lake County Surveyor's Office)

`government.usgis_salt_lake_coun_top3.get` · `GET /services/PLSS_Sections_New/FeatureServer/1/query` · passed 3/3 live tests, ~84 ms

The features represented here are spatially constrained by the boundary of Salt Lake County. Intended for general mapping and planning purposes only. This feature is continually being updated by Salt Lake County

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
  "action": "government.usgis_salt_lake_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Salt Lake County Surveyor's Office

`government.usgis_salt_lake_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CountyOwnership_September2017"` |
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
  "action": "government.usgis_salt_lake_coun_rows.get",
  "inputs": {
    "service": "CountyOwnership_September2017",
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

