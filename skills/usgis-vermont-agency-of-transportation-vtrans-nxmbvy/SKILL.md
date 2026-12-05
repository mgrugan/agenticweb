# Vermont Agency of Transportation (VTrans)

Public records and map data published by Vermont Agency of Transportation (VTrans) in the United States: VT Rail Trails - Public View - All, Counties Towns Light, VTrans Small Culvert Inventory.

- **Category:** government
- **Website:** https://services1.arcgis.com/NXmBVyW5TaiCXqFs/arcgis/rest/services
- **API:** https://services1.arcgis.com/NXmBVyW5TaiCXqFs/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vermont Agency of Transportation (VTr…

`government.usgis_vermont_agency_services.list` · `GET /services` · passed 3/3 live tests, ~304 ms

List the map data services published by Vermont Agency of Transportation (VTrans)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_vermont_agency_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VT Rail Trails - Public View - All (Vermont Agency of Transportation (VTrans))

`government.usgis_vermont_agency_top1.get` · `GET /services/VT_Rail_Trails_Viewer_Public/FeatureServer/0/query` · passed 3/3 live tests, ~207 ms

VT Rail Trails Viewer Public - source data for Place Creative web map Points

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
  "action": "government.usgis_vermont_agency_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Counties Towns Light (Vermont Agency of Transportation (VTrans))

`government.usgis_vermont_agency_top2.get` · `GET /services/Counties_Towns_Light/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

VT Counties & Towns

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
  "action": "government.usgis_vermont_agency_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VTrans Small Culvert Inventory (Vermont Agency of Transportation (VTrans))

`government.usgis_vermont_agency_top3.get` · `GET /services/VTrans_Small_Culvert_Inventory/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Vermont Agency of Transportation culverts less than 6 feet in length, drop inlet, access holes, and inspections.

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
  "action": "government.usgis_vermont_agency_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Vermont Agency of Transportation (V…

`government.usgis_vermont_agency_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~96 ms

Get rows from any data layer published by Vermont Agency of Transportation (VTrans)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"VT_Rail_Trails_Viewer_Public"` |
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
  "action": "government.usgis_vermont_agency_rows.get",
  "inputs": {
    "service": "VT_Rail_Trails_Viewer_Public",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

