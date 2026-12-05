# Coshocton County Tax Map & GIS Department

Public records and map data published by Coshocton County Tax Map & GIS Department in the United States: Floodplain, FloodplainPanel, BaseFloodElevations.

- **Category:** government
- **Website:** https://services5.arcgis.com/zhyAQE7C1EXFJ6bG/arcgis/rest/services
- **API:** https://services5.arcgis.com/zhyAQE7C1EXFJ6bG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Coshocton County Tax Map & GIS Depart…

`government.usgis_coshocton_coun_services.list` · `GET /services` · passed 3/3 live tests, ~201 ms

List the map data services published by Coshocton County Tax Map & GIS Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_coshocton_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Floodplain (Coshocton County Tax Map & GIS Department)

`government.usgis_coshocton_coun_top1.get` · `GET /services/Floodplain/FeatureServer/0/query` · passed 3/3 live tests, ~505 ms

Floodplain data used for the Coshocton County Data Viewer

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
  "action": "government.usgis_coshocton_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FloodplainPanel (Coshocton County Tax Map & GIS Department)

`government.usgis_coshocton_coun_top2.get` · `GET /services/FloodplainPanel/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Floodplain panel used for the Coshocton County Data Viewer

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
  "action": "government.usgis_coshocton_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Coshocton County Tax Map & GIS Depa…

`government.usgis_coshocton_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by Coshocton County Tax Map & GIS Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Floodplain"` |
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
  "action": "government.usgis_coshocton_coun_rows.get",
  "inputs": {
    "service": "Floodplain",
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

## Not used

- `/services/BaseFloodElevations/FeatureServer/0/query`: failed live test: site returned an error

