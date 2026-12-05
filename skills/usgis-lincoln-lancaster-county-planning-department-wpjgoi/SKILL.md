# Lincoln/Lancaster County Planning Department

Public records and map data published by Lincoln/Lancaster County Planning Department in the United States: TrafficCamerasMap WFL1, Street 27th O St, City Limit 2020.

- **Category:** government
- **Website:** https://services1.arcgis.com/wpJGOi6N4Rq5cqFv/arcgis/rest/services
- **API:** https://services1.arcgis.com/wpJGOi6N4Rq5cqFv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lincoln/Lancaster County Planning Dep…

`government.usgis_lincoln_lancas_services.list` · `GET /services` · passed 3/3 live tests, ~667 ms

List the map data services published by Lincoln/Lancaster County Planning Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lincoln_lancas_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TrafficCamerasMap WFL1 (Lincoln/Lancaster County Planning Department)

`government.usgis_lincoln_lancas_top1.get` · `GET /services/TrafficCamerasMap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Traffic camera feeds used for public facing applications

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
  "action": "government.usgis_lincoln_lancas_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lincoln/Lancaster County Planning D…

`government.usgis_lincoln_lancas_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~56 ms

Get rows from any data layer published by Lincoln/Lancaster County Planning Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TrafficCamerasMap_WFL1"` |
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
  "action": "government.usgis_lincoln_lancas_rows.get",
  "inputs": {
    "service": "TrafficCamerasMap_WFL1",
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

- `/services/Street_27th_O_St/FeatureServer/0/query`: failed live test: site returned an error
- `/services/City_Limit_2020/FeatureServer/0/query`: failed live test: site returned an error

