# City of Mt. Juliet - GIS Division

Public records and map data published by City of Mt. Juliet - GIS Division in the United States: Mt Juliet PLM Tyler, Current Mt Juliet Streets, Public Safety.

- **Category:** government
- **Website:** https://services1.arcgis.com/SXlSqsMsFxtSuzjx/arcgis/rest/services
- **API:** https://services1.arcgis.com/SXlSqsMsFxtSuzjx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Mt. Juliet - GIS Division

`government.usgis_city_of_mt_jul_services.list` · `GET /services` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_mt_jul_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Mt Juliet PLM Tyler (City of Mt. Juliet - GIS Division)

`government.usgis_city_of_mt_jul_top1.get` · `GET /services/Mt_Juliet_PLM_Tyler/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Gov Built data update for December 4th, 2026.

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
  "action": "government.usgis_city_of_mt_jul_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Current Mt Juliet Streets (City of Mt. Juliet - GIS Division)

`government.usgis_city_of_mt_jul_top2.get` · `GET /services/Current_Mt_Juliet_Streets/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

This is the description text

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
  "action": "government.usgis_city_of_mt_jul_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Safety (City of Mt. Juliet - GIS Division)

`government.usgis_city_of_mt_jul_top3.get` · `GET /services/Public_Safety/FeatureServer/4/query` · passed 3/3 live tests, ~155 ms

Public Safety Layers: Traffic Signals, MJPD Locations, FDMJ Locations, Police Zones, and Fire Zones.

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
  "action": "government.usgis_city_of_mt_jul_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Mt. Juliet - GIS Division

`government.usgis_city_of_mt_jul_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Mt_Juliet_PLM_Tyler"` |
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
  "action": "government.usgis_city_of_mt_jul_rows.get",
  "inputs": {
    "service": "Mt_Juliet_PLM_Tyler",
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

