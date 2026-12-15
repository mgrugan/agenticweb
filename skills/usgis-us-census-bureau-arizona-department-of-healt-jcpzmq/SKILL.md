# US Census Bureau Arizona Department of Health Services

Public records and map data published by US Census Bureau Arizona Department of Health Services in the United States: TSP 2050 Interactive Map, TSP 2040 Data, Pima HIN Places.

- **Category:** government
- **Website:** https://services2.arcgis.com/jCPZmQjF0kIPAohC/arcgis/rest/services
- **API:** https://services2.arcgis.com/jCPZmQjF0kIPAohC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau Arizona Department o…

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~1813 ms

List the map data services published by US Census Bureau Arizona Department of Health Services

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

### TSP 2050 Interactive Map (US Census Bureau Arizona Department of Health Servi…

`government.usgis_us_census_bure_top1.get` · `GET /services/TSP_2050_Interactive_Map/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

TSP 2050 Interactive Map, published by US Census Bureau Arizona Department of Health Services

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

### TSP 2040 Data (US Census Bureau Arizona Department of Health Services)

`government.usgis_us_census_bure_top2.get` · `GET /services/TSP_2040_Data/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

TSP 2040 Data, published by US Census Bureau Arizona Department of Health Services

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

### Get rows from any data layer published by US Census Bureau Arizona Department…

`government.usgis_us_census_bure_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~17 ms

Get rows from any data layer published by US Census Bureau Arizona Department of Health Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TSP_2050_Interactive_Map"` |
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
    "service": "TSP_2050_Interactive_Map",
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

- `/services/Pima_HIN_Places/FeatureServer/0/query`: failed live test: site returned an error

