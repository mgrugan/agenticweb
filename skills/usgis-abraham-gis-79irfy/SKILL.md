# Abraham GIS

Public records and map data published by Abraham GIS in the United States: Newberry Parcels, Newberry Shopping.

- **Category:** government
- **Website:** https://services.arcgis.com/79iRfY7qdh2smreu/arcgis/rest/services
- **API:** https://services.arcgis.com/79iRfY7qdh2smreu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Abraham GIS

`government.usgis_abraham_gis_79_services.list` · `GET /services` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_abraham_gis_79_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Newberry Parcels (Abraham GIS)

`government.usgis_abraham_gis_79_top1.get` · `GET /services/Newberry_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~175 ms

parcels and city limits for the city of newberry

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
  "action": "government.usgis_abraham_gis_79_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Newberry Shopping (Abraham GIS)

`government.usgis_abraham_gis_79_top2.get` · `GET /services/Newberry_Shopping/FeatureServer/0/query` · passed 3/3 live tests, ~200 ms

This layer depicts Downtown Newberry shopping options.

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
  "action": "government.usgis_abraham_gis_79_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Abraham GIS

`government.usgis_abraham_gis_79_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Newberry_Parcels"` |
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
  "action": "government.usgis_abraham_gis_79_rows.get",
  "inputs": {
    "service": "Newberry_Parcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

