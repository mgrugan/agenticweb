# El Paso County/Colorado Springs Utilities

Public records and map data published by El Paso County/Colorado Springs Utilities in the United States: [19-412] Parcels, Sindalah Models.

- **Category:** government
- **Website:** https://services5.arcgis.com/74bZbbuf05Ctvbzv/arcgis/rest/services
- **API:** https://services5.arcgis.com/74bZbbuf05Ctvbzv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by El Paso County/Colorado Springs Utili…

`government.usgis_el_paso_county_services.list` · `GET /services` · passed 3/3 live tests, ~2167 ms

List the map data services published by El Paso County/Colorado Springs Utilities

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_el_paso_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### [19-412] Parcels (El Paso County/Colorado Springs Utilities)

`government.usgis_el_paso_county_top1.get` · `GET /services/Parcels_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

El Paso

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
  "action": "government.usgis_el_paso_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sindalah Models (El Paso County/Colorado Springs Utilities)

`government.usgis_el_paso_county_top2.get` · `GET /services/TEST_OBJ_WSL1/FeatureServer/0/query` · passed 3/3 live tests, ~845 ms

GLB models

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
  "action": "government.usgis_el_paso_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by El Paso County/Colorado Springs Uti…

`government.usgis_el_paso_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

Get rows from any data layer published by El Paso County/Colorado Springs Utilities

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_WFL1"` |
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
  "action": "government.usgis_el_paso_county_rows.get",
  "inputs": {
    "service": "Parcels_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

