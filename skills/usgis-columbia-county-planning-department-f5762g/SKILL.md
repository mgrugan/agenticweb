# Columbia County Planning Department

Public records and map data published by Columbia County Planning Department in the United States: Town and City Boundaries, Village Boundaries, Wetlands DEC.

- **Category:** government
- **Website:** https://services3.arcgis.com/F5762GA30C3SyZFy/arcgis/rest/services
- **API:** https://services3.arcgis.com/F5762GA30C3SyZFy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Columbia County Planning Department

`government.usgis_columbia_count_services.list` · `GET /services` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_columbia_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Town and City Boundaries (Columbia County Planning Department)

`government.usgis_columbia_count_top1.get` · `GET /services/ColumbiaCountyTownCityBoundaries/FeatureServer/3/query` · passed 3/3 live tests, ~103 ms

Town and city boundaries in Columbia County, NY. Created for general reference use, for mapping, analysis, planning, and public distribution.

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
  "action": "government.usgis_columbia_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Village Boundaries (Columbia County Planning Department)

`government.usgis_columbia_count_top2.get` · `GET /services/ColumbiaCountyVillageBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Village boundaries in Columbia County, NY. Created for general reference use, for mapping, analysis, planning, and public distribution.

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
  "action": "government.usgis_columbia_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Columbia County Planning Department

`government.usgis_columbia_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~23 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ColumbiaCountyTownCityBoundaries"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_columbia_count_rows.get",
  "inputs": {
    "service": "ColumbiaCountyTownCityBoundaries",
    "layer": 3,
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

- `/services/Wetlands_DEC/FeatureServer/0/query`: failed live test: site returned an error

