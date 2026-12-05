# Illinois Department of Transportation

Public records and map data published by Illinois Department of Transportation in the United States: Illinois Gateway Traffic Cameras, IDOT Waterway Ferries, Regularly Flooded Roads For Public Use.

- **Category:** government
- **Website:** https://services2.arcgis.com/aIrBD8yn1TDTEXoz/arcgis/rest/services
- **API:** https://services2.arcgis.com/aIrBD8yn1TDTEXoz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Illinois Department of Transportation

`government.usgis_illinois_depar_services.list` · `GET /services` · passed 3/3 live tests, ~721 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_illinois_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Illinois Gateway Traffic Cameras (Illinois Department of Transportation)

`government.usgis_illinois_depar_top1.get` · `GET /services/TrafficCamerasTM_Public/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Gateway Traveler Information provides camera snapshot images throughout its coverage area in the form of camera icons on its maps and images in its camera report.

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
  "action": "government.usgis_illinois_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IDOT Waterway Ferries (Illinois Department of Transportation)

`government.usgis_illinois_depar_top2.get` · `GET /services/Waterway_Ferries/FeatureServer/0/query` · passed 3/3 live tests, ~63 ms

Ferry services are offered to Illinois residents and visitors in order to improve access across bordering Illinois. IDOT owns and operates two free ferries that travel across the Illinois River.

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
  "action": "government.usgis_illinois_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Regularly Flooded Roads For Public Use (Illinois Department of Transportation)

`government.usgis_illinois_depar_top3.get` · `GET /services/RegularlyFloodedRoadsForPublicUse/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Regularly flooded roads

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
  "action": "government.usgis_illinois_depar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Illinois Department of Transportation

`government.usgis_illinois_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~46 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TrafficCamerasTM_Public"` |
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
  "action": "government.usgis_illinois_depar_rows.get",
  "inputs": {
    "service": "TrafficCamerasTM_Public",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://services2.arcgis.com.

