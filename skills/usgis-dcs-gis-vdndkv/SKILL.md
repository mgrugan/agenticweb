# DCS GIS

Public records and map data published by DCS GIS in the United States: Allegheny County Municipal Boundaries, Allegheny County Municipal Boundaries, Allegheny County Council Districts.

- **Category:** government
- **Website:** https://services1.arcgis.com/vdNDkVykv9vEWFX4/arcgis/rest/services
- **API:** https://services1.arcgis.com/vdNDkVykv9vEWFX4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DCS GIS

`government.usgis_dcs_gis_vdndkv_services.list` · `GET /services` · passed 3/3 live tests, ~839 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dcs_gis_vdndkv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Allegheny County Municipal Boundaries (DCS GIS)

`government.usgis_dcs_gis_vdndkv_top1.get` · `GET /services/Allegheny_County_Municipal_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

(appended website number)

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
  "action": "government.usgis_dcs_gis_vdndkv_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Allegheny County Municipal Boundaries (DCS GIS)

`government.usgis_dcs_gis_vdndkv_top2.get` · `GET /services/AlleghenyCountyMunicipalBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Allegheny County Municipal Boundaries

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
  "action": "government.usgis_dcs_gis_vdndkv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Allegheny County Council Districts (DCS GIS)

`government.usgis_dcs_gis_vdndkv_top3.get` · `GET /services/Council_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

Allegheny County Council Districts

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
  "action": "government.usgis_dcs_gis_vdndkv_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by DCS GIS

`government.usgis_dcs_gis_vdndkv_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Allegheny_County_Municipal_Boundaries"` |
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
  "action": "government.usgis_dcs_gis_vdndkv_rows.get",
  "inputs": {
    "service": "Allegheny_County_Municipal_Boundaries",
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

