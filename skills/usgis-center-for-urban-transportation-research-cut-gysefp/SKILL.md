# Center for Urban Transportation Research (CUTR)

Public records and map data published by Center for Urban Transportation Research (CUTR) in the United States: Safety By Design District 1 WFL1, Transit Demand BG Tract Names WFL1, Florida BG NoWater.

- **Category:** government
- **Website:** https://services6.arcgis.com/gySeFPvKSomSpwhA/arcgis/rest/services
- **API:** https://services6.arcgis.com/gySeFPvKSomSpwhA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Center for Urban Transportation Resea…

`government.usgis_center_for_urb_services.list` · `GET /services` · passed 3/3 live tests, ~172 ms

List the map data services published by Center for Urban Transportation Research (CUTR)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_center_for_urb_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Safety By Design District 1 WFL1 (Center for Urban Transportation Research (C…

`government.usgis_center_for_urb_top1.get` · `GET /services/Safety_By_Design_District_1_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

Pedestrian Rectangular Rapid Flashing Beacons (RRFB) in FDOT District 1.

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
  "action": "government.usgis_center_for_urb_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Transit Demand BG Tract Names WFL1 (Center for Urban Transportation Research …

`government.usgis_center_for_urb_top2.get` · `GET /services/Transit_Demand_BG_Tract_Names_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~84 ms

Maps for Vicky to see where service aligns with need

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
  "action": "government.usgis_center_for_urb_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Florida BG NoWater (Center for Urban Transportation Research (CUTR))

`government.usgis_center_for_urb_top3.get` · `GET /services/Florida_BG_NoWater/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

Blockgroup with Water Removed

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
  "action": "government.usgis_center_for_urb_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Center for Urban Transportation Res…

`government.usgis_center_for_urb_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

Get rows from any data layer published by Center for Urban Transportation Research (CUTR)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Safety_By_Design_District_1_WFL1"` |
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
  "action": "government.usgis_center_for_urb_rows.get",
  "inputs": {
    "service": "Safety_By_Design_District_1_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

