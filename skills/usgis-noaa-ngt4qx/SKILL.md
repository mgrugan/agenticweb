# NOAA

Public records and map data published by NOAA in the United States: Firefly Grid Lines, World Happiness Index 2017, Intact Habitat Cores (2023).

- **Category:** government
- **Website:** https://services.arcgis.com/nGt4QxSblgDfeJn9/arcgis/rest/services
- **API:** https://services.arcgis.com/nGt4QxSblgDfeJn9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NOAA

`government.usgis_noaa_ngt4qx_services.list` · `GET /services` · passed 3/3 live tests, ~854 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_noaa_ngt4qx_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Firefly Grid Lines (NOAA)

`government.usgis_noaa_ngt4qx_top1.get` · `GET /services/Graticule/FeatureServer/1/query` · passed 3/3 live tests, ~181 ms

A cartographic graticule, clipped into discrete layers for land and ocean grid lines of latitude and longitude, for stylistic flexibility.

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
  "action": "government.usgis_noaa_ngt4qx_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### World Happiness Index 2017 (NOAA)

`government.usgis_noaa_ngt4qx_top2.get` · `GET /services/World_Happiness_Index_2017/FeatureServer/1/query` · passed 3/3 live tests, ~149 ms

Six explanation variables for the UN World Happiness Index, 2017.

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
  "action": "government.usgis_noaa_ngt4qx_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Intact Habitat Cores (2023) (NOAA)

`government.usgis_noaa_ngt4qx_top3.get` · `GET /services/Intact_Habitat_Cores__2023_/FeatureServer/0/query` · passed 3/3 live tests, ~191 ms

This layer represents modeled Intact Habitat Cores, or minimally disturbed natural areas in the U.S. It was created as part of Esri’s Green Infrastructure Initiative following methods developed by the Green Infrastructure Center. It is a 2023 update to the previously published Intact Habitat Cores (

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
  "action": "government.usgis_noaa_ngt4qx_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NOAA

`government.usgis_noaa_ngt4qx_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~190 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Graticule"` |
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
  "action": "government.usgis_noaa_ngt4qx_rows.get",
  "inputs": {
    "service": "Graticule",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

