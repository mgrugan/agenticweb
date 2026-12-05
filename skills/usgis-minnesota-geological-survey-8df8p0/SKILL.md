# Minnesota Geological Survey

Public records and map data published by Minnesota Geological Survey in the United States: MSPcc holc1934web, Individual Cities WFL1, Historical National Boundaries.

- **Category:** government
- **Website:** https://services.arcgis.com/8df8p0NlLFEShl0r/arcgis/rest/services
- **API:** https://services.arcgis.com/8df8p0NlLFEShl0r/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### MSPcc holc1934web (Minnesota Geological Survey)

`government.usgis_minnesota_geol_top1.get` · `GET /services/MSPcc_holc1934web/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

As a part of the ‘New Deal’ the Federal Housing Administration classified urban residential areas for the Home Owners’ Loan Corporation in 1934 as shown on this map as a measure of lending risk.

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
  "action": "government.usgis_minnesota_geol_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Individual Cities WFL1 (Minnesota Geological Survey)

`government.usgis_minnesota_geol_top2.get` · `GET /services/Individual_Cities_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Individual Cities WFL1, published by Minnesota Geological Survey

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
  "action": "government.usgis_minnesota_geol_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historical National Boundaries (Minnesota Geological Survey)

`government.usgis_minnesota_geol_top3.get` · `GET /services/Historic_National_Boundaries_NEW/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

Historical national boundaries for key years in history, including 1800, 1914, 1918, 1939, 1945, 1970, 1990, and 2000.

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
  "action": "government.usgis_minnesota_geol_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Minnesota Geological Survey

`government.usgis_minnesota_geol_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MSPcc_holc1934web"` |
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
  "action": "government.usgis_minnesota_geol_rows.get",
  "inputs": {
    "service": "MSPcc_holc1934web",
    "layer": 0,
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

- `/services`: failed live test: timeout

