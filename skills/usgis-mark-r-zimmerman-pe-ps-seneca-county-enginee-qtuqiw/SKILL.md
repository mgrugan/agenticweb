# Mark R. Zimmerman PE/PS Seneca County Engineer

Public records and map data published by Mark R. Zimmerman PE/PS Seneca County Engineer in the United States: Parcels, Stone Monuments.

- **Category:** government
- **Website:** https://services3.arcgis.com/qtUqiWMMpIa7Q9uP/arcgis/rest/services
- **API:** https://services3.arcgis.com/qtUqiWMMpIa7Q9uP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mark R. Zimmerman PE/PS Seneca County…

`government.usgis_mark_r_zimmerm_services.list` · `GET /services` · passed 3/3 live tests, ~107 ms

List the map data services published by Mark R. Zimmerman PE/PS Seneca County Engineer

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mark_r_zimmerm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (Mark R. Zimmerman PE/PS Seneca County Engineer)

`government.usgis_mark_r_zimmerm_top1.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Seneca County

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
  "action": "government.usgis_mark_r_zimmerm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stone Monuments (Mark R. Zimmerman PE/PS Seneca County Engineer)

`government.usgis_mark_r_zimmerm_top2.get` · `GET /services/Stone_Monuments/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

Seneca County Basemap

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
  "action": "government.usgis_mark_r_zimmerm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mark R. Zimmerman PE/PS Seneca Coun…

`government.usgis_mark_r_zimmerm_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~21 ms

Get rows from any data layer published by Mark R. Zimmerman PE/PS Seneca County Engineer

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels"` |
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
  "action": "government.usgis_mark_r_zimmerm_rows.get",
  "inputs": {
    "service": "Parcels",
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

