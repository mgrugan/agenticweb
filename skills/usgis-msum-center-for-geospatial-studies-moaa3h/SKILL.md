# MSUM Center for Geospatial Studies

Public records and map data published by MSUM Center for Geospatial Studies in the United States: Tamarac MMV, DOT Bikeway AGOL.

- **Category:** government
- **Website:** https://services5.arcgis.com/moaA3HxQt4OOoZz7/arcgis/rest/services
- **API:** https://services5.arcgis.com/moaA3HxQt4OOoZz7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MSUM Center for Geospatial Studies

`government.usgis_msum_center_fo_services.list` · `GET /services` · passed 3/3 live tests, ~174 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_msum_center_fo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tamarac MMV (MSUM Center for Geospatial Studies)

`government.usgis_msum_center_fo_top1.get` · `GET /services/Tamarac_MMV/FeatureServer/0/query` · passed 3/3 live tests, ~548 ms

Base map layers for the Map Your View application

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
  "action": "government.usgis_msum_center_fo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DOT Bikeway AGOL (MSUM Center for Geospatial Studies)

`government.usgis_msum_center_fo_top2.get` · `GET /services/DOT_Bikeway_AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

This is a "potential" bikeway application. Potential Routes for bikeways were identified using a "factors and constraints" modeling schema.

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
  "action": "government.usgis_msum_center_fo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by MSUM Center for Geospatial Studies

`government.usgis_msum_center_fo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Tamarac_MMV"` |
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
  "action": "government.usgis_msum_center_fo_rows.get",
  "inputs": {
    "service": "Tamarac_MMV",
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

