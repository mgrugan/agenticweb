# Ada County Assessors Office - Land Records Division

Public records and map data published by Ada County Assessors Office - Land Records Division in the United States: AdaCountyPrecincts, Ada County Address Points, Impact Areas.

- **Category:** government
- **Website:** https://services2.arcgis.com/dgGjZc6xAH5m5JyP/arcgis/rest/services
- **API:** https://services2.arcgis.com/dgGjZc6xAH5m5JyP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ada County Assessors Office - Land Re…

`government.usgis_ada_county_ass_services.list` · `GET /services` · passed 3/3 live tests, ~421 ms

List the map data services published by Ada County Assessors Office - Land Records Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ada_county_ass_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AdaCountyPrecincts (Ada County Assessors Office - Land Records Division)

`government.usgis_ada_county_ass_top1.get` · `GET /services/AdaCountyPrecincts/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Ada County Precinct boundaries. Updated January 2022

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
  "action": "government.usgis_ada_county_ass_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ada County Address Points (Ada County Assessors Office - Land Records Division)

`government.usgis_ada_county_ass_top2.get` · `GET /services/Address_Points/FeatureServer/21/query` · passed 3/3 live tests, ~116 ms

This service delivers detailed address point data for Ada County, Idaho, supporting address mapping, verification, and location-based services. This dataset is updated on a weekly basis.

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
  "action": "government.usgis_ada_county_ass_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ada County Assessors Office - Land …

`government.usgis_ada_county_ass_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~72 ms

Get rows from any data layer published by Ada County Assessors Office - Land Records Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AdaCountyPrecincts"` |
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
  "action": "government.usgis_ada_county_ass_rows.get",
  "inputs": {
    "service": "AdaCountyPrecincts",
    "layer": 0,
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

- `/services/Impact_Areas/FeatureServer/0/query`: failed live test: site returned an error

