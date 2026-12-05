# Arkansas GIS Office

Public records and map data published by Arkansas GIS Office in the United States: Agriculture Department Assets, State Buildings WFL1, Demarc Updated Analysis 20130930.

- **Category:** government
- **Website:** https://services.arcgis.com/PwY9ZuZRDiI5nXUB/arcgis/rest/services
- **API:** https://services.arcgis.com/PwY9ZuZRDiI5nXUB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arkansas GIS Office

`government.usgis_arkansas_gis_o_services.list` · `GET /services` · passed 3/3 live tests, ~515 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arkansas_gis_o_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Agriculture Department Assets (Arkansas GIS Office)

`government.usgis_arkansas_gis_o_top1.get` · `GET /services/Agriculture_Department_Assets/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

AR Agriculture Assets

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
  "action": "government.usgis_arkansas_gis_o_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### State Buildings WFL1 (Arkansas GIS Office)

`government.usgis_arkansas_gis_o_top2.get` · `GET /services/State_Buildings_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~148 ms

State Buildings WFL1, published by Arkansas GIS Office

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
  "action": "government.usgis_arkansas_gis_o_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arkansas GIS Office

`government.usgis_arkansas_gis_o_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~62 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Agriculture_Department_Assets"` |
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
  "action": "government.usgis_arkansas_gis_o_rows.get",
  "inputs": {
    "service": "Agriculture_Department_Assets",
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

- `/services/Demarc_Updated_Analysis_20130930/FeatureServer/0/query`: failed live test: site returned an error

