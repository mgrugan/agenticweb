# Delaware Valley Regional Planning Commission (DVRPC)

Public records and map data published by Delaware Valley Regional Planning Commission (DVRPC) in the United States: FEMA Flood Zones WFL1, EJ WFL1, Water Supply WFL1.

- **Category:** government
- **Website:** https://services6.arcgis.com/krSNOBBGf8rF7cNp/arcgis/rest/services
- **API:** https://services6.arcgis.com/krSNOBBGf8rF7cNp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Delaware Valley Regional Planning Com…

`government.usgis_delaware_valle_services.list` · `GET /services` · passed 3/3 live tests, ~434 ms

List the map data services published by Delaware Valley Regional Planning Commission (DVRPC)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_delaware_valle_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FEMA Flood Zones WFL1 (Delaware Valley Regional Planning Commission (DVRPC))

`government.usgis_delaware_valle_top1.get` · `GET /services/FEMA_Flood_Zones_WFL1/FeatureServer/16/query` · passed 3/3 live tests, ~163 ms

FEMA Flood Zones WFL1, published by Delaware Valley Regional Planning Commission (DVRPC)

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
  "action": "government.usgis_delaware_valle_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EJ WFL1 (Delaware Valley Regional Planning Commission (DVRPC))

`government.usgis_delaware_valle_top2.get` · `GET /services/EJ_WFL1/FeatureServer/16/query` · passed 3/3 live tests, ~169 ms

EJ WFL1, published by Delaware Valley Regional Planning Commission (DVRPC)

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
  "action": "government.usgis_delaware_valle_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Supply WFL1 (Delaware Valley Regional Planning Commission (DVRPC))

`government.usgis_delaware_valle_top3.get` · `GET /services/Water_Supply_WFL1/FeatureServer/46/query` · passed 3/3 live tests, ~161 ms

Water Supply WFL1, published by Delaware Valley Regional Planning Commission (DVRPC)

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
  "action": "government.usgis_delaware_valle_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Delaware Valley Regional Planning C…

`government.usgis_delaware_valle_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~161 ms

Get rows from any data layer published by Delaware Valley Regional Planning Commission (DVRPC)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FEMA_Flood_Zones_WFL1"` |
| `layer` | yes | integer | `16` |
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
  "action": "government.usgis_delaware_valle_rows.get",
  "inputs": {
    "service": "FEMA_Flood_Zones_WFL1",
    "layer": 16,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

