# New Mexico Department of Wildlife (NMDOW)

Public records and map data published by New Mexico Department of Wildlife (NMDOW) in the United States: New Mexico Fishing Waters Map Layers, NM Game Management Units, Elk Management Zones.

- **Category:** government
- **Website:** https://services2.arcgis.com/CjbW1bVhK4dB3WOa/arcgis/rest/services
- **API:** https://services2.arcgis.com/CjbW1bVhK4dB3WOa/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Mexico Department of Wildlife (NM…

`government.usgis_new_mexico_dep_services.list` · `GET /services` · passed 3/3 live tests, ~404 ms

List the map data services published by New Mexico Department of Wildlife (NMDOW)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_mexico_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### New Mexico Fishing Waters Map Layers (New Mexico Department of Wildlife (NMDOW))

`government.usgis_new_mexico_dep_top1.get` · `GET /services/Fishing_Waters_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~78 ms

New Mexico Fishing Waters Map Layers. Layers include trophy bass waters, summer catfish waters, special trout waters (lakes and streams), stream and lake habitat improvement project areas, and boat ramps.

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
  "action": "government.usgis_new_mexico_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NM Game Management Units (New Mexico Department of Wildlife (NMDOW))

`government.usgis_new_mexico_dep_top2.get` · `GET /services/NMDGF_Game_Management_Units_I_E__v2_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

New Mexico Department of Wildlife Game Management Units.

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
  "action": "government.usgis_new_mexico_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Elk Management Zones (New Mexico Department of Wildlife (NMDOW))

`government.usgis_new_mexico_dep_top3.get` · `GET /services/Elk_Management_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~55 ms

New Mexico Elk Management Zones.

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
  "action": "government.usgis_new_mexico_dep_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New Mexico Department of Wildlife (…

`government.usgis_new_mexico_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~49 ms

Get rows from any data layer published by New Mexico Department of Wildlife (NMDOW)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Fishing_Waters_Map_WFL1"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_new_mexico_dep_rows.get",
  "inputs": {
    "service": "Fishing_Waters_Map_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

