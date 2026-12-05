# USACE/Lake Lanier GIS

Public records and map data published by USACE/Lake Lanier GIS in the United States: Fish Attractor Public, Rec Areas and Islands, Lanier Boat Ramps viewer.

- **Category:** government
- **Website:** https://services2.arcgis.com/sdTb0lsRURdKFejG/arcgis/rest/services
- **API:** https://services2.arcgis.com/sdTb0lsRURdKFejG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USACE/Lake Lanier GIS

`government.usgis_usace_lake_lan_services.list` · `GET /services` · passed 3/3 live tests, ~471 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usace_lake_lan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fish Attractor Public (USACE/Lake Lanier GIS)

`government.usgis_usace_lake_lan_top1.get` · `GET /services/FishAttractorPublic/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Inventory of fish attractors on Lake Lanier. Can be made of natural or synthetic materials as approved by USACE.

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
  "action": "government.usgis_usace_lake_lan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rec Areas and Islands (USACE/Lake Lanier GIS)

`government.usgis_usace_lake_lan_top2.get` · `GET /services/Rec_Areas_and_Islands/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

filtered view from OPSL_MP_Compartments_2, used as a background in the master plan plate maps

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
  "action": "government.usgis_usace_lake_lan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lanier Boat Ramps viewer (USACE/Lake Lanier GIS)

`government.usgis_usace_lake_lan_top3.get` · `GET /services/Lake_Lanier_Boat_Ramps_viewer/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Boat ramp locations and status on Lake Sidney Lanier, Georgia. Ramp status may change due to environmental, public health and safety, or operational concerns.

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
  "action": "government.usgis_usace_lake_lan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USACE/Lake Lanier GIS

`government.usgis_usace_lake_lan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~20 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FishAttractorPublic"` |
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
  "action": "government.usgis_usace_lake_lan_rows.get",
  "inputs": {
    "service": "FishAttractorPublic",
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

