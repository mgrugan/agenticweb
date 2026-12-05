# Kittitas County Auditor

Public records and map data published by Kittitas County Auditor in the United States: AdministrativeLayers, Solar Power Overlay.

- **Category:** government
- **Website:** https://gis.co.kittitas.wa.us/kcgis/rest/services
- **API:** https://gis.co.kittitas.wa.us/kcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kittitas County Auditor

`government.usgis_gis_kittitas_w_services.list` · `GET /services` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_kittitas_w_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AdministrativeLayers (Kittitas County Auditor)

`government.usgis_gis_kittitas_w_top1.get` · `GET /services/OpenData/AdministrativeLayers/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

All county districts for the purpose of exposing as a group layer for COMPAS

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
  "action": "government.usgis_gis_kittitas_w_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Solar Power Overlay (Kittitas County Auditor)

`government.usgis_gis_kittitas_w_top2.get` · `GET /services/OpenData/SolarOverlay/MapServer/0/query` · passed 3/3 live tests, ~78 ms

This dataset depicts the Kittias County Solar Power Production Facilites (SPPFs) Overlay, pursuant to Kittitas County Code 17.61C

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
  "action": "government.usgis_gis_kittitas_w_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.kittitas.wa.us.

