# City of Hurricane Planning Comission and City Council

Public records and map data published by City of Hurricane Planning Comission and City Council in the United States: WaterGroup, PiBranch, Hurricane City Limits-sym OLD.

- **Category:** government
- **Website:** https://services3.arcgis.com/YkC4Iaje1llJo8SI/arcgis/rest/services
- **API:** https://services3.arcgis.com/YkC4Iaje1llJo8SI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Hurricane Planning Comission …

`government.usgis_city_of_hurric_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

List the map data services published by City of Hurricane Planning Comission and City Council

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_hurric_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WaterGroup (City of Hurricane Planning Comission and City Council)

`government.usgis_city_of_hurric_top1.get` · `GET /services/WaterGroup/FeatureServer/61/query` · passed 3/3 live tests, ~111 ms

WaterGroup, published by City of Hurricane Planning Comission and City Council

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
  "action": "government.usgis_city_of_hurric_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PiBranch (City of Hurricane Planning Comission and City Council)

`government.usgis_city_of_hurric_top2.get` · `GET /services/PiBranch/FeatureServer/96/query` · passed 3/3 live tests, ~110 ms

PiBranch, published by City of Hurricane Planning Comission and City Council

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
  "action": "government.usgis_city_of_hurric_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hurricane City Limits-sym OLD (City of Hurricane Planning Comission and City …

`government.usgis_city_of_hurric_top3.get` · `GET /services/Municipal_Boundaries/FeatureServer/9/query` · passed 3/3 live tests, ~114 ms

Hurricane City Limits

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
  "action": "government.usgis_city_of_hurric_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Hurricane Planning Comissio…

`government.usgis_city_of_hurric_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

Get rows from any data layer published by City of Hurricane Planning Comission and City Council

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WaterGroup"` |
| `layer` | yes | integer | `61` |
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
  "action": "government.usgis_city_of_hurric_rows.get",
  "inputs": {
    "service": "WaterGroup",
    "layer": 61,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

