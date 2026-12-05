# Pierce Transit

Public records and map data published by Pierce Transit in the United States: SeparateRoutes Sept18, Bus Routes, Park and Rides.

- **Category:** government
- **Website:** https://services2.arcgis.com/fBDXdj7Zh91YF2mv/arcgis/rest/services
- **API:** https://services2.arcgis.com/fBDXdj7Zh91YF2mv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pierce Transit

`government.usgis_pierce_transit_services.list` · `GET /services` · passed 3/3 live tests, ~487 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pierce_transit_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SeparateRoutes Sept18 (Pierce Transit)

`government.usgis_pierce_transit_top1.get` · `GET /services/SeparateRoutes_Mar18/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

Pierce Transit routes. Every route as a separate feature class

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
  "action": "government.usgis_pierce_transit_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bus Routes (Pierce Transit)

`government.usgis_pierce_transit_top2.get` · `GET /services/Bus_Routes/FeatureServer/1/query` · passed 3/3 live tests, ~133 ms

Pierce Transit Bus Routes including Gig Harbor Trolley. Updated June 2025.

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
  "action": "government.usgis_pierce_transit_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Park and Rides (Pierce Transit)

`government.usgis_pierce_transit_top3.get` · `GET /services/Park_and_Rides/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Pierce Transit Park and Ride Locations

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
  "action": "government.usgis_pierce_transit_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pierce Transit

`government.usgis_pierce_transit_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SeparateRoutes_Mar18"` |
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
  "action": "government.usgis_pierce_transit_rows.get",
  "inputs": {
    "service": "SeparateRoutes_Mar18",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

