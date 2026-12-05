# City of Los Angeles Department of Aging

Public records and map data published by City of Los Angeles Department of Aging in the United States: Senior Housing, Senior Centers and Meal Sites, Community Equity and Health Index (Top Quintile) (2013).

- **Category:** government
- **Website:** https://services1.arcgis.com/tp9wqSVX1AitKgjd/arcgis/rest/services
- **API:** https://services1.arcgis.com/tp9wqSVX1AitKgjd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Los Angeles Department of Aging

`government.usgis_city_of_los_an_services.list` · `GET /services` · passed 3/3 live tests, ~493 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_los_an_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Senior Housing (City of Los Angeles Department of Aging)

`government.usgis_city_of_los_an_top1.get` · `GET /services/Senior_Housing/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

This is a list of all senior facilties, maintained by the City of Los Angeles Department of Aging.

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
  "action": "government.usgis_city_of_los_an_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Senior Centers and Meal Sites (City of Los Angeles Department of Aging)

`government.usgis_city_of_los_an_top2.get` · `GET /services/OlderAdultCongregateMealLocations/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

This is a list of all the older adult congregate meal locations, last updated June 14, 2016.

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
  "action": "government.usgis_city_of_los_an_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Community Equity and Health Index (Top Quintile) (2013) (City of Los Angeles …

`government.usgis_city_of_los_an_top3.get` · `GET /services/chei_2015/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Community Health and Equity Index (Top Quintile) (2013) by Census Tract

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
  "action": "government.usgis_city_of_los_an_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Los Angeles Department of A…

`government.usgis_city_of_los_an_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~114 ms

Get rows from any data layer published by City of Los Angeles Department of Aging

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Senior_Housing"` |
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
  "action": "government.usgis_city_of_los_an_rows.get",
  "inputs": {
    "service": "Senior_Housing",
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

