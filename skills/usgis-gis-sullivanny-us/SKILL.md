# gis.sullivanny.us

Public records and map data published by gis.sullivanny.us in the United States: Parcels, Special Districts, Tax Roll Parcels 2023.

- **Category:** government
- **Website:** https://gis.sullivanny.us/arcgis/rest/services
- **API:** https://gis.sullivanny.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.sullivanny.us

`government.usgis_gis_sullivanny_services.list` · `GET /services` · passed 3/3 live tests, ~408 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_sullivanny_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (gis.sullivanny.us)

`government.usgis_gis_sullivanny_top1.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~221 ms

Parcels as shown on the tax maps for Sullivan County, NY. Boundaries are representational and are intended to be used for visualization and taxation purposes only. Not to be used for conveyance purposes.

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
  "action": "government.usgis_gis_sullivanny_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Special Districts (gis.sullivanny.us)

`government.usgis_gis_sullivanny_top2.get` · `GET /services/Special_Districts/FeatureServer/4/query` · passed 3/3 live tests, ~1632 ms

Special Districts as shown on the tax maps for Sullivan County, NY. Boundaries are representational and are intended to be used for visualization and taxation purposes only. Not to be used for conveyance purposes.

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
  "action": "government.usgis_gis_sullivanny_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tax Roll Parcels 2023 (gis.sullivanny.us)

`government.usgis_gis_sullivanny_top3.get` · `GET /services/Hosted/Tax_Roll_Parcels_2023/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Tax Roll Parcels 2023, boundaries combined with assessment roll information, parcels and ownership record. Please note: this data is for visualization only, not for conveyance purposes.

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
  "action": "government.usgis_gis_sullivanny_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.sullivanny.us

`government.usgis_gis_sullivanny_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~218 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels"` |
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
  "action": "government.usgis_gis_sullivanny_rows.get",
  "inputs": {
    "service": "Parcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.sullivanny.us.

