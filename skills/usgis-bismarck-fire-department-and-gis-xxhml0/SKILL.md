# Bismarck Fire Department and GIS

Public records and map data published by Bismarck Fire Department and GIS in the United States: Bismarck Stormwater Infrastructure View, Street Lights View, Subdivisions.

- **Category:** government
- **Website:** https://services1.arcgis.com/XxHmL09eFqJWI0gE/arcgis/rest/services
- **API:** https://services1.arcgis.com/XxHmL09eFqJWI0gE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bismarck Fire Department and GIS

`government.usgis_bismarck_fire_services.list` · `GET /services` · passed 3/3 live tests, ~258 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bismarck_fire_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bismarck Stormwater Infrastructure View (Bismarck Fire Department and GIS)

`government.usgis_bismarck_fire_top1.get` · `GET /services/Storm_view/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Detailed stormwater infrastructure layers for Bismarck, including pipes, manholes, inlets, valves, pump stations, and detention ponds for comprehensive urban water management.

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
  "action": "government.usgis_bismarck_fire_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Street Lights View (Bismarck Fire Department and GIS)

`government.usgis_bismarck_fire_top2.get` · `GET /services/Street_Lights_View/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Bismarck Street Light Data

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
  "action": "government.usgis_bismarck_fire_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Subdivisions (Bismarck Fire Department and GIS)

`government.usgis_bismarck_fire_top3.get` · `GET /services/Subdivisions/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Subdivisions within the City of Bismarck and its ETA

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
  "action": "government.usgis_bismarck_fire_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bismarck Fire Department and GIS

`government.usgis_bismarck_fire_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~91 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Storm_view"` |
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
  "action": "government.usgis_bismarck_fire_rows.get",
  "inputs": {
    "service": "Storm_view",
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

