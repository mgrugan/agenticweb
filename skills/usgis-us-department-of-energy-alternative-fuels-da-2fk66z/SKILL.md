# US Department of Energy Alternative Fuels Data Center

Public records and map data published by US Department of Energy Alternative Fuels Data Center in the United States: Flood Zones 2020, Oxbow Eco Center Data Refresh Web Map WFL1, Oxbow Eco Center Web Map WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/2fk66zq5sgMBsD3C/arcgis/rest/services
- **API:** https://services1.arcgis.com/2fk66zq5sgMBsD3C/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Department of Energy Alternative F…

`government.usgis_us_department_services.list` · `GET /services` · passed 3/3 live tests, ~116 ms

List the map data services published by US Department of Energy Alternative Fuels Data Center

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_department_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Flood Zones 2020 (US Department of Energy Alternative Fuels Data Center)

`government.usgis_us_department_top1.get` · `GET /services/FloodZones2020/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Current FEMA flood zones in St Lucie County Florida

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
  "action": "government.usgis_us_department_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Oxbow Eco Center Data Refresh Web Map WFL1 (US Department of Energy Alternati…

`government.usgis_us_department_top2.get` · `GET /services/Oxbow_Eco_Center___Data_Refresh_Web_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

Oxbow Eco Center Data Refresh Web Map WFL1, published by US Department of Energy Alternative Fuels Data Center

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
  "action": "government.usgis_us_department_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Oxbow Eco Center Web Map WFL1 (US Department of Energy Alternative Fuels Data…

`government.usgis_us_department_top3.get` · `GET /services/Oxbow_Eco_Center___Web_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Oxbow Eco Center Web Map WFL1, published by US Department of Energy Alternative Fuels Data Center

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
  "action": "government.usgis_us_department_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by US Department of Energy Alternative…

`government.usgis_us_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~21 ms

Get rows from any data layer published by US Department of Energy Alternative Fuels Data Center

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FloodZones2020"` |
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
  "action": "government.usgis_us_department_rows.get",
  "inputs": {
    "service": "FloodZones2020",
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

