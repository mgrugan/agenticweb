# Arizona Geological Survey

Public records and map data published by Arizona Geological Survey in the United States: Wildlands Network Map WFL1, Active Faults, Landslides.

- **Category:** government
- **Website:** https://services1.arcgis.com/Ezk9fcjSUkeadg6u/arcgis/rest/services
- **API:** https://services1.arcgis.com/Ezk9fcjSUkeadg6u/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Wildlands Network Map WFL1 (Arizona Geological Survey)

`government.usgis_arizona_geolog_top1.get` · `GET /services/Wildlands_Network_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

Wildland Network Map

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
  "action": "government.usgis_arizona_geolog_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Active Faults (Arizona Geological Survey)

`government.usgis_arizona_geolog_top2.get` · `GET /services/Active_Faults/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

Active faults throughout Arizona. Data are derived from Pearthree (1998) and the Arizona Natural Hazards Viewer.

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
  "action": "government.usgis_arizona_geolog_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Landslides (Arizona Geological Survey)

`government.usgis_arizona_geolog_top3.get` · `GET /services/Landslides/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

The term landslides here encompasses many types of mass movement features including rock falls, slides, topples, debris flows, and earth slides. Landslide features range in size from small localized slides a few tens of feet across to complexes of many large slide blocks miles wide. In 2015 AZGS beg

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
  "action": "government.usgis_arizona_geolog_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arizona Geological Survey

`government.usgis_arizona_geolog_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Wildlands_Network_Map_WFL1"` |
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
  "action": "government.usgis_arizona_geolog_rows.get",
  "inputs": {
    "service": "Wildlands_Network_Map_WFL1",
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

- `/services`: failed live test: response exceeds 1000000 bytes

