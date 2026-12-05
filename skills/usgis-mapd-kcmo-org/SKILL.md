# mapd.kcmo.org

Public records and map data published by mapd.kcmo.org in the United States: City Limit, Trash Day, KCMO Capital Projects Updated.

- **Category:** government
- **Website:** https://mapd.kcmo.org/kcgis/rest/services
- **API:** https://mapd.kcmo.org/kcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by mapd.kcmo.org

`government.usgis_mapd_kcmo_services.list` · `GET /services` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapd_kcmo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limit (mapd.kcmo.org)

`government.usgis_mapd_kcmo_top1.get` · `GET /services/AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

City Limit, published by mapd.kcmo.org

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
  "action": "government.usgis_mapd_kcmo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by mapd.kcmo.org

`government.usgis_mapd_kcmo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AGOL"` |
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
  "action": "government.usgis_mapd_kcmo_rows.get",
  "inputs": {
    "service": "AGOL",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mapd.kcmo.org.

## Not used

- `/services/AGOL/MapServer/0/query`: failed live test: site returned an error
- `/services/DataLayers/MapServer/0/query`: failed live test: site returned an error

