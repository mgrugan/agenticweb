# Oregon Geospatial Enterprise Office

Public records and map data published by Oregon Geospatial Enterprise Office in the United States: find locations use case distribution center, MedicareSpendingPerCapita, portland distribution center sequence app.

- **Category:** government
- **Website:** https://services1.arcgis.com/hLJbHVT9ZrDIzK0I/arcgis/rest/services
- **API:** https://services1.arcgis.com/hLJbHVT9ZrDIzK0I/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find locations use case distribution center (Oregon Geospatial Enterprise Off…

`government.usgis_oregon_geospat_top1.get` · `GET /services/find_locations_use_case_distribution_center/FeatureServer/0/query` · passed 3/3 live tests, ~176 ms

Fiind Locations use case - grocery distribution center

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
  "action": "government.usgis_oregon_geospat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MedicareSpendingPerCapita (Oregon Geospatial Enterprise Office)

`government.usgis_oregon_geospat_top2.get` · `GET /services/MedicareSpendingPerCapita/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Regression Workshop Demo for the Health UC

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
  "action": "government.usgis_oregon_geospat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Portland distribution center sequence app (Oregon Geospatial Enterprise Office)

`government.usgis_oregon_geospat_top3.get` · `GET /services/portland_distribution_center_sequence_app/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Fiind Locations use case - grocery distribution center - sequenced story map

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
  "action": "government.usgis_oregon_geospat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oregon Geospatial Enterprise Office

`government.usgis_oregon_geospat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~73 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"find_locations_use_case_distribution_center"` |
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
  "action": "government.usgis_oregon_geospat_rows.get",
  "inputs": {
    "service": "find_locations_use_case_distribution_center",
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

## Not used

- `/services`: failed live test: unstable response shape

