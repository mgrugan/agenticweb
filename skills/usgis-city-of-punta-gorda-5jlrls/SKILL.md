# City of Punta Gorda

Public records and map data published by City of Punta Gorda in the United States: CityLimits, CityVotingDistricts Layer, PointsOfInterest Layer.

- **Category:** government
- **Website:** https://services2.arcgis.com/5JLRlSJ1GZgyherX/arcgis/rest/services
- **API:** https://services2.arcgis.com/5JLRlSJ1GZgyherX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Punta Gorda

`government.usgis_city_of_punta_services.list` · `GET /services` · passed 3/3 live tests, ~281 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_punta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityLimits (City of Punta Gorda)

`government.usgis_city_of_punta_top1.get` · `GET /services/CityLimits/FeatureServer/0/query` · passed 3/3 live tests, ~33 ms

City of Punta Gorda - City Limits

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
  "action": "government.usgis_city_of_punta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CityVotingDistricts Layer (City of Punta Gorda)

`government.usgis_city_of_punta_top2.get` · `GET /services/CityVotingDistricts_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Council Districts for the City of Punta Gorda Florida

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
  "action": "government.usgis_city_of_punta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PointsOfInterest Layer (City of Punta Gorda)

`government.usgis_city_of_punta_top3.get` · `GET /services/PointsOfInterest_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Points of Interest for the City of Punta Gorda Florida, based on CCGIS data July, 2018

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
  "action": "government.usgis_city_of_punta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Punta Gorda

`government.usgis_city_of_punta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~7 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityLimits"` |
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
  "action": "government.usgis_city_of_punta_rows.get",
  "inputs": {
    "service": "CityLimits",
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

