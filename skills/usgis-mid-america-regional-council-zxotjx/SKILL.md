# Mid-America Regional Council

Public records and map data published by Mid-America Regional Council in the United States: Belton Streets, Belton City Boundary, Belton Parcels.

- **Category:** government
- **Website:** https://services6.arcgis.com/ZxotJxQo35Sx0jNg/arcgis/rest/services
- **API:** https://services6.arcgis.com/ZxotJxQo35Sx0jNg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mid-America Regional Council

`government.usgis_mid_america_re_services.list` · `GET /services` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mid_america_re_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Belton Streets (Mid-America Regional Council)

`government.usgis_mid_america_re_top1.get` · `GET /services/Streets/FeatureServer/20/query` · passed 3/3 live tests, ~108 ms

Street centerline data for Belton, Missouri, with roadway, routing, and pavement attributes for transportation and public works management.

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
  "action": "government.usgis_mid_america_re_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Belton City Boundary (Mid-America Regional Council)

`government.usgis_mid_america_re_top2.get` · `GET /services/Belton_Boundary/FeatureServer/40/query` · passed 3/3 live tests, ~85 ms

This service provides the municipal boundary for Belton, Missouri, as a single polygon layer for city limit reference and mapping.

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
  "action": "government.usgis_mid_america_re_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Belton Parcels (Mid-America Regional Council)

`government.usgis_mid_america_re_top3.get` · `GET /services/Belton_Parcels/FeatureServer/49/query` · passed 3/3 live tests, ~91 ms

Parcel data for Belton in Cass County, Missouri, with property and assessor attributes for local land records and tax-related workflows.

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
  "action": "government.usgis_mid_america_re_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mid-America Regional Council

`government.usgis_mid_america_re_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~22 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Streets"` |
| `layer` | yes | integer | `20` |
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
  "action": "government.usgis_mid_america_re_rows.get",
  "inputs": {
    "service": "Streets",
    "layer": 20,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

