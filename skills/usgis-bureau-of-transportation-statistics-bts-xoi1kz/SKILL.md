# Bureau of Transportation Statistics (BTS)

Public records and map data published by Bureau of Transportation Statistics (BTS) in the United States: North American Rail Network Lines, StoryMap Demo, CorridorID IntermediateStops.

- **Category:** government
- **Website:** https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest/services
- **API:** https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bureau of Transportation Statistics (…

`government.usgis_bureau_of_tran_services.list` · `GET /services` · passed 3/3 live tests, ~1910 ms

List the map data services published by Bureau of Transportation Statistics (BTS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bureau_of_tran_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### North American Rail Network Lines (Bureau of Transportation Statistics (BTS))

`government.usgis_bureau_of_tran_top1.get` · `GET /services/NTAD_North_American_Rail_Network_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

This Bureau of Transportation Statistics (BTS) feature layer, utilizing National Geospatial Data Asset (NGDA) data, displays North America's railway system. This layer is using a current federal service as its source.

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
  "action": "government.usgis_bureau_of_tran_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### StoryMap Demo (Bureau of Transportation Statistics (BTS))

`government.usgis_bureau_of_tran_top2.get` · `GET /services/StoryMap_Demo/FeatureServer/9/query` · passed 3/3 live tests, ~117 ms

StoryMap Demo, published by Bureau of Transportation Statistics (BTS)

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
  "action": "government.usgis_bureau_of_tran_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CorridorID IntermediateStops (Bureau of Transportation Statistics (BTS))

`government.usgis_bureau_of_tran_top3.get` · `GET /services/CorridorID_IntermediateStops/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

CID stops for 2024 StoryMap. Produced by FRA.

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
  "action": "government.usgis_bureau_of_tran_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bureau of Transportation Statistics…

`government.usgis_bureau_of_tran_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~72 ms

Get rows from any data layer published by Bureau of Transportation Statistics (BTS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NTAD_North_American_Rail_Network_Lines"` |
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
  "action": "government.usgis_bureau_of_tran_rows.get",
  "inputs": {
    "service": "NTAD_North_American_Rail_Network_Lines",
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

