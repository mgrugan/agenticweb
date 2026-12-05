# Edited by Thurston County Assessor's Department.

Public records and map data published by Edited by Thurston County Assessor's Department. in the United States: FEMA Flood Zones, Thurston Shoreline Master Program.

- **Category:** government
- **Website:** https://map.co.thurston.wa.us/arcgis/rest/services
- **API:** https://map.co.thurston.wa.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Edited by Thurston County Assessor's …

`government.usgis_map_thurston_w_services.list` · `GET /services` · passed 3/3 live tests, ~60 ms

List the map data services published by Edited by Thurston County Assessor's Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_map_thurston_w_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FEMA Flood Zones (Edited by Thurston County Assessor's Department.)

`government.usgis_map_thurston_w_top1.get` · `GET /services/Thurston/FEMAFloodZones2020/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

The FIRM is the basis for floodplain management, mitigation, and insurance activities for the National Flood Insurance Program (NFIP). Insurance applications include enforcement of the mandatory purchase requirement of the Flood Disaster Protection Act, which "... requires the purchase of flood insu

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
  "action": "government.usgis_map_thurston_w_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Thurston Shoreline Master Program (Edited by Thurston County Assessor's Depar…

`government.usgis_map_thurston_w_top2.get` · `GET /services/Thurston/Thurston_ShorelineMasterPlan/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Shoreline Master Program Designations for Thurston County effective May 15, 1990. This layer is used as a screening tool for planners and permit center personnel in determining impacts to property.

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
  "action": "government.usgis_map_thurston_w_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://map.co.thurston.wa.us.

