# FEMA

Public records and map data published by FEMA in the United States: Miami County Floodplain, Concord Twp Zoning V, Newton Twp Zoning V.

- **Category:** government
- **Website:** https://services.arcgis.com/3TIUdMHOqnLBrZEH/arcgis/rest/services
- **API:** https://services.arcgis.com/3TIUdMHOqnLBrZEH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA

`government.usgis_fema_3tiudm_services.list` · `GET /services` · passed 3/3 live tests, ~1391 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fema_3tiudm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Miami County Floodplain (FEMA)

`government.usgis_fema_3tiudm_top1.get` · `GET /services/MiamiCountyFloodplain/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

Original flood plain data for Miami County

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
  "action": "government.usgis_fema_3tiudm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Concord Twp Zoning V (FEMA)

`government.usgis_fema_3tiudm_top2.get` · `GET /services/Concord_Twp_Zoning_V/FeatureServer/0/query` · passed 3/3 live tests, ~188 ms

Zoning for Concord Twp, Miami County, Ohio, 2016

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
  "action": "government.usgis_fema_3tiudm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Newton Twp Zoning V (FEMA)

`government.usgis_fema_3tiudm_top3.get` · `GET /services/Newton_Twp_Zoning_V/FeatureServer/0/query` · passed 3/3 live tests, ~135 ms

Zoning for Newton Twp, Miami County, Ohio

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
  "action": "government.usgis_fema_3tiudm_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by FEMA

`government.usgis_fema_3tiudm_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~120 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MiamiCountyFloodplain"` |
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
  "action": "government.usgis_fema_3tiudm_rows.get",
  "inputs": {
    "service": "MiamiCountyFloodplain",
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

