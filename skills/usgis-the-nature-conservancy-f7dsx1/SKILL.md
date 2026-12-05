# The Nature Conservancy

Public records and map data published by The Nature Conservancy in the United States: Ataya TN Trails TWRA public view, Meramec Data Viewer WFL1, Land Trust Network.

- **Category:** government
- **Website:** https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services
- **API:** https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Ataya TN Trails TWRA public view (The Nature Conservancy)

`government.usgis_the_nature_con_top1.get` · `GET /services/Ataya_Trails_TWRA_public_view/FeatureServer/4/query` · passed 3/3 live tests, ~191 ms

SHARED TO TWRA WEB APP. DO NOT DELETE OR CHANGE. Authoritative source for currently open trails on TWRA's North Cumberland WMA, Ed Carter Unit, which is operated for the public use on land owned by CF Ataya and jointly managed with The Nature Conservancy. Closed and unsanctioned trails do not appear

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
  "action": "government.usgis_the_nature_con_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Meramec Data Viewer WFL1 (The Nature Conservancy)

`government.usgis_the_nature_con_top2.get` · `GET /services/Meramec_Data_Viewer_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~145 ms

Data layers for Meramec SWAT online map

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
  "action": "government.usgis_the_nature_con_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by The Nature Conservancy

`government.usgis_the_nature_con_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~143 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Ataya_Trails_TWRA_public_view"` |
| `layer` | yes | integer | `4` |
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
  "action": "government.usgis_the_nature_con_rows.get",
  "inputs": {
    "service": "Ataya_Trails_TWRA_public_view",
    "layer": 4,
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

- `/services`: failed live test: response exceeds 1000000 bytes
- `/services/Land_Trust_Network/FeatureServer/0/query`: failed live test: site returned an error

