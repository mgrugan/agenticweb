# City of Shreveport

Public records and map data published by City of Shreveport in the United States: Capital Projects Data All Funded Projects view, SHELTER HOUSING, HALFWAY HOUSES.

- **Category:** government
- **Website:** https://services3.arcgis.com/cEsSI6IR59h5UGE4/arcgis/rest/services
- **API:** https://services3.arcgis.com/cEsSI6IR59h5UGE4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Shreveport

`government.usgis_city_of_shreve_services.list` · `GET /services` · passed 3/3 live tests, ~392 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_shreve_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Capital Projects Data All Funded Projects view (City of Shreveport)

`government.usgis_city_of_shreve_top1.get` · `GET /services/Capital_Projects_Data_All_Funded_Projects_view/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

View layer for City of Shreveport Bond-Funded Capital Project Dashboard and Hub Site.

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
  "action": "government.usgis_city_of_shreve_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SHELTER HOUSING (City of Shreveport)

`government.usgis_city_of_shreve_top2.get` · `GET /services/SHELTER_HOUSING/FeatureServer/0/query` · passed 3/3 live tests, ~184 ms

SHELTER HOUSING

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
  "action": "government.usgis_city_of_shreve_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HALFWAY HOUSES (City of Shreveport)

`government.usgis_city_of_shreve_top3.get` · `GET /services/HALFWAY_HOUSES/FeatureServer/0/query` · passed 3/3 live tests, ~163 ms

HALFWAY HOUSES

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
  "action": "government.usgis_city_of_shreve_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Shreveport

`government.usgis_city_of_shreve_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~22 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Capital_Projects_Data_All_Funded_Projects_view"` |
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
  "action": "government.usgis_city_of_shreve_rows.get",
  "inputs": {
    "service": "Capital_Projects_Data_All_Funded_Projects_view",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

