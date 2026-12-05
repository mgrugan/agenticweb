# Town of Windsor GIS

Public records and map data published by Town of Windsor GIS in the United States: NCWA Layers, Potable Water, Bike Map.

- **Category:** government
- **Website:** https://services3.arcgis.com/0z17zZWWifqrYfyb/arcgis/rest/services
- **API:** https://services3.arcgis.com/0z17zZWWifqrYfyb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Windsor GIS

`government.usgis_town_of_windso_services.list` · `GET /services` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_windso_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NCWA Layers (Town of Windsor GIS)

`government.usgis_town_of_windso_top1.get` · `GET /services/NCWA_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

NCWA Boundaries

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
  "action": "government.usgis_town_of_windso_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Potable Water (Town of Windsor GIS)

`government.usgis_town_of_windso_top2.get` · `GET /services/Potable_Water/FeatureServer/18/query` · passed 3/3 live tests, ~97 ms

Spatial data for potable water system of Town of Windsor, CO.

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
  "action": "government.usgis_town_of_windso_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bike Map (Town of Windsor GIS)

`government.usgis_town_of_windso_top3.get` · `GET /services/Bike_Map/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

A Windsor, Colorado feature service containing bike and trail network layers, street centerlines, public destinations, disc golf features, and the town boundary.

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
  "action": "government.usgis_town_of_windso_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Windsor GIS

`government.usgis_town_of_windso_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~23 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NCWA_Layers"` |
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
  "action": "government.usgis_town_of_windso_rows.get",
  "inputs": {
    "service": "NCWA_Layers",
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

