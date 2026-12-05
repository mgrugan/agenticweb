# Scott County GIS

Public records and map data published by Scott County GIS in the United States: CUP IUP view, MS4 Boundaries February 2020, Parcels.

- **Category:** government
- **Website:** https://services.arcgis.com/DqIh9WAsIZcPlBEF/arcgis/rest/services
- **API:** https://services.arcgis.com/DqIh9WAsIZcPlBEF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Scott County GIS

`government.usgis_scott_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~458 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_scott_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CUP IUP view (Scott County GIS)

`government.usgis_scott_county_g_top1.get` · `GET /services/CUP_IUP_view/FeatureServer/0/query` · passed 3/3 live tests, ~184 ms

Permits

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
  "action": "government.usgis_scott_county_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (Scott County GIS)

`government.usgis_scott_county_g_top3.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~158 ms

Scott County Parcels.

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
  "action": "government.usgis_scott_county_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Scott County GIS

`government.usgis_scott_county_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CUP_IUP_view"` |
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
  "action": "government.usgis_scott_county_g_rows.get",
  "inputs": {
    "service": "CUP_IUP_view",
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

## Not used

- `/services/MS4_Boundaries_February_2020/FeatureServer/0/query`: failed live test: site returned an error

