# US Census Bureau

Public records and map data published by US Census Bureau in the United States: StateBoundaries, US StateBoundaries Regions.

- **Category:** government
- **Website:** https://services6.arcgis.com/JPHnO04QsCAZhbdw/arcgis/rest/services
- **API:** https://services6.arcgis.com/JPHnO04QsCAZhbdw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~113 ms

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

### StateBoundaries (US Census Bureau)

`government.usgis_us_census_bure_top1.get` · `GET /services/StateBoundaries/FeatureServer/3/query` · passed 3/3 live tests, ~94 ms

These data are intended for geographic display and analysis at the national level, and for large regional areas. The data should be displayed and analyzed at scales appropriate for 1:1,000,000-scale data. No responsibility is assumed by the National Atlas of the United States in the use of these dat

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

### US StateBoundaries Regions (US Census Bureau)

`government.usgis_us_census_bure_top2.get` · `GET /services/US_StateBoundaries_Regions/FeatureServer/2/query` · passed 3/3 live tests, ~99 ms

These data are intended for geographic display and analysis at the national level, and for large regional areas. The data should be displayed and analyzed at scales appropriate for 1:1,000,000-scale data. No responsibility is assumed by the National Atlas of the United States in the use of these dat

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

### Get rows from any data layer published by US Census Bureau

`government.usgis_us_census_bure_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"StateBoundaries"` |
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
  "action": "government.usgis_us_census_bure_rows.get",
  "inputs": {
    "service": "StateBoundaries",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

