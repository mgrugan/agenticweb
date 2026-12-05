# U.S. Army Corps of Engineers

Public records and map data published by U.S. Army Corps of Engineers in the United States: Priority Acquisition, Hurricane Inundation Zones Barnstable, Jenkins Bogs.

- **Category:** government
- **Website:** https://services8.arcgis.com/1oVdxEFkby5AIGKR/arcgis/rest/services
- **API:** https://services8.arcgis.com/1oVdxEFkby5AIGKR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Army Corps of Engineers

`government.usgis_u_s_army_corps_services.list` · `GET /services` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_army_corps_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Priority Acquisition (U.S. Army Corps of Engineers)

`government.usgis_u_s_army_corps_top1.get` · `GET /services/Priority_Acquisition/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

BLT Land Acquisition Priorities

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
  "action": "government.usgis_u_s_army_corps_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Army Corps of Engineers

`government.usgis_u_s_army_corps_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~108 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Priority_Acquisition"` |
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
  "action": "government.usgis_u_s_army_corps_rows.get",
  "inputs": {
    "service": "Priority_Acquisition",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/Hurricane_Inundation_Zones_Barnstable/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Jenkins_Bogs/FeatureServer/0/query`: failed live test: site returned an error

