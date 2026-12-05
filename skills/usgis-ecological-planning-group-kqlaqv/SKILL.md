# Ecological Planning Group

Public records and map data published by Ecological Planning Group in the United States: DARs SpatialJoin, GC Boundaries, DNR SLR Scenarios.

- **Category:** government
- **Website:** https://services6.arcgis.com/KqlaqVP5Rs5GgFBB/arcgis/rest/services
- **API:** https://services6.arcgis.com/KqlaqVP5Rs5GgFBB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ecological Planning Group

`government.usgis_ecological_pla_services.list` · `GET /services` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ecological_pla_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DARs SpatialJoin (Ecological Planning Group)

`government.usgis_ecological_pla_top1.get` · `GET /services/DARs_SpatialJoin/FeatureServer/0/query` · passed 3/3 live tests, ~245 ms

Road segments representing centerlines of all roadways or carriageways in a local government. Typically, this information is compiled from orthoimagery or other aerial photography sources. This representation of the road centerlines support address geocoding and mapping. It also serves as a source f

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
  "action": "government.usgis_ecological_pla_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GC Boundaries (Ecological Planning Group)

`government.usgis_ecological_pla_top2.get` · `GET /services/GC_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Boundary Datasets for Garden City GA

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
  "action": "government.usgis_ecological_pla_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DNR SLR Scenarios (Ecological Planning Group)

`government.usgis_ecological_pla_top3.get` · `GET /services/DNR_SLR_Scenarios/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

DNR SLR Scenarios, published by Ecological Planning Group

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
  "action": "government.usgis_ecological_pla_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ecological Planning Group

`government.usgis_ecological_pla_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DARs_SpatialJoin"` |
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
  "action": "government.usgis_ecological_pla_rows.get",
  "inputs": {
    "service": "DARs_SpatialJoin",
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

