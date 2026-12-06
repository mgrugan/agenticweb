# Sunrise Cloud SMART GIS®

Public records and map data published by Sunrise Cloud SMART GIS® in the United States: Utah Parcels Post 69, Inventory Viewer - Read Only Service.

- **Category:** government
- **Website:** https://services.arcgis.com/NLojPQtYgvtbGgW1/arcgis/rest/services
- **API:** https://services.arcgis.com/NLojPQtYgvtbGgW1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sunrise Cloud SMART GIS®

`government.usgis_sunrise_cloud_services.list` · `GET /services` · passed 3/3 live tests, ~409 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sunrise_cloud_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utah Parcels Post 69 (Sunrise Cloud SMART GIS®)

`government.usgis_sunrise_cloud_top1.get` · `GET /services/Utah_Parcels_Post_69/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

GIS mapping data representing parcel boundaries and county tax roll attributes.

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
  "action": "government.usgis_sunrise_cloud_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Inventory Viewer - Read Only Service (Sunrise Cloud SMART GIS®)

`government.usgis_sunrise_cloud_top2.get` · `GET /services/LeadServiceInventory_ViewOnly_69d2f6ebc07843bfa900851ee75ea038/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

A read-only feature service view used to visualize the Inventory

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
  "action": "government.usgis_sunrise_cloud_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sunrise Cloud SMART GIS®

`government.usgis_sunrise_cloud_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Utah_Parcels_Post_69"` |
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
  "action": "government.usgis_sunrise_cloud_rows.get",
  "inputs": {
    "service": "Utah_Parcels_Post_69",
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

