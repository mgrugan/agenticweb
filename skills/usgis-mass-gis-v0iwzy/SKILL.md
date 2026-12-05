# Mass GIS

Public records and map data published by Mass GIS in the United States: NHESP PriHab, CoastalTownExtendedBoundaries, ACECs.

- **Category:** government
- **Website:** https://services1.arcgis.com/V0IwZydl46p6pVDQ/arcgis/rest/services
- **API:** https://services1.arcgis.com/V0IwZydl46p6pVDQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mass GIS

`government.usgis_mass_gis_v0iwz_services.list` · `GET /services` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mass_gis_v0iwz_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NHESP PriHab (Mass GIS)

`government.usgis_mass_gis_v0iwz_top1.get` · `GET /services/NHESP_PriHab/FeatureServer/0/query` · passed 3/3 live tests, ~235 ms

NHESP Priority Habitats of Rare Species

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
  "action": "government.usgis_mass_gis_v0iwz_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CoastalTownExtendedBoundaries (Mass GIS)

`government.usgis_mass_gis_v0iwz_top2.get` · `GET /services/CoastalTownExtendedBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~217 ms

Massachusetts Coastal Towns Boundaries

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
  "action": "government.usgis_mass_gis_v0iwz_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ACECs (Mass GIS)

`government.usgis_mass_gis_v0iwz_top3.get` · `GET /services/ACECs/FeatureServer/0/query` · passed 3/3 live tests, ~194 ms

Massachusetts Areas of Critical Environmental Concern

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
  "action": "government.usgis_mass_gis_v0iwz_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mass GIS

`government.usgis_mass_gis_v0iwz_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NHESP_PriHab"` |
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
  "action": "government.usgis_mass_gis_v0iwz_rows.get",
  "inputs": {
    "service": "NHESP_PriHab",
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

