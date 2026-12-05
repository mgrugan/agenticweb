# MPD GIS

Public records and map data published by MPD GIS in the United States: Raton Zoning Map WFL1, Raton Roads, Raton Zoning Districts.

- **Category:** government
- **Website:** https://services8.arcgis.com/BqqKfe5Sy3Aybg55/arcgis/rest/services
- **API:** https://services8.arcgis.com/BqqKfe5Sy3Aybg55/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MPD GIS

`government.usgis_mpd_gis_bqqkfe_services.list` · `GET /services` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mpd_gis_bqqkfe_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Raton Zoning Map WFL1 (MPD GIS)

`government.usgis_mpd_gis_bqqkfe_top1.get` · `GET /services/Raton_Zoning_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Web Map of City of Raton Zoning Data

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
  "action": "government.usgis_mpd_gis_bqqkfe_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Raton Roads (MPD GIS)

`government.usgis_mpd_gis_bqqkfe_top2.get` · `GET /services/Raton_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~666 ms

Raton, New Mexico, NM, Roads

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
  "action": "government.usgis_mpd_gis_bqqkfe_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Raton Zoning Districts (MPD GIS)

`government.usgis_mpd_gis_bqqkfe_top3.get` · `GET /services/Raton_Zoning_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Zoning Districts for the City of Raton, NM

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
  "action": "government.usgis_mpd_gis_bqqkfe_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by MPD GIS

`government.usgis_mpd_gis_bqqkfe_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Raton_Zoning_Map_WFL1"` |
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
  "action": "government.usgis_mpd_gis_bqqkfe_rows.get",
  "inputs": {
    "service": "Raton_Zoning_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

