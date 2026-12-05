# Tahoe Regional Planning Agency

Public records and map data published by Tahoe Regional Planning Agency in the United States: Lake Tahoe Water Trail and Access Points, Tahoe Boating Feature Layers (Hosted).

- **Category:** government
- **Website:** https://services5.arcgis.com/fXXSUzHD5JjcOt1v/arcgis/rest/services
- **API:** https://services5.arcgis.com/fXXSUzHD5JjcOt1v/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tahoe Regional Planning Agency

`government.usgis_tahoe_regional_services.list` · `GET /services` · passed 3/3 live tests, ~260 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tahoe_regional_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lake Tahoe Water Trail and Access Points (Tahoe Regional Planning Agency)

`government.usgis_tahoe_regional_top1.get` · `GET /services/LakeTahoeWaterTrail_gdb/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

This service provides detailed spatial data on Lake Tahoe's water trails, campgrounds, and public launch and landing sites to support outdoor recreation and planning.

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
  "action": "government.usgis_tahoe_regional_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tahoe Boating Feature Layers (Hosted) (Tahoe Regional Planning Agency)

`government.usgis_tahoe_regional_top2.get` · `GET /services/TahoeBoating/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Hosted feature layers that support the Tahoe Boating App, including marinas, no-wake zones, boat ramps, beaches, and other key on-water navigation and safety features.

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
  "action": "government.usgis_tahoe_regional_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Tahoe Regional Planning Agency

`government.usgis_tahoe_regional_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LakeTahoeWaterTrail_gdb"` |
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
  "action": "government.usgis_tahoe_regional_rows.get",
  "inputs": {
    "service": "LakeTahoeWaterTrail_gdb",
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

