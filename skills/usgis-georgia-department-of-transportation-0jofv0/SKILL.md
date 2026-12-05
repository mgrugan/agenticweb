# Georgia Department of Transportation

Public records and map data published by Georgia Department of Transportation in the United States: ARPA Capital Project Fund Layer, Community Anchor Institutions Layer, StateOwnedRails.

- **Category:** government
- **Website:** https://services5.arcgis.com/0JofV0ocsiMyrWAn/arcgis/rest/services
- **API:** https://services5.arcgis.com/0JofV0ocsiMyrWAn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Georgia Department of Transportation

`government.usgis_georgia_depart_services.list` · `GET /services` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_georgia_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ARPA Capital Project Fund Layer (Georgia Department of Transportation)

`government.usgis_georgia_depart_top1.get` · `GET /services/BEAD_Portal_GrantData/FeatureServer/1/query` · passed 3/3 live tests, ~119 ms

ARPA Capital Project Fund Layer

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
  "action": "government.usgis_georgia_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Community Anchor Institutions Layer (Georgia Department of Transportation)

`government.usgis_georgia_depart_top2.get` · `GET /services/GA_CAI_View/FeatureServer/1/query` · passed 3/3 live tests, ~132 ms

Georgia Community Anchor Institutions (CAI) that do not meet the BEAD broadband requirement (1000 Mpbs symmetrical)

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
  "action": "government.usgis_georgia_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### StateOwnedRails (Georgia Department of Transportation)

`government.usgis_georgia_depart_top3.get` · `GET /services/StateOwnedRails/FeatureServer/0/query` · passed 3/3 live tests, ~783 ms

State of Georgia Owned Railroads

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
  "action": "government.usgis_georgia_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Georgia Department of Transportation

`government.usgis_georgia_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BEAD_Portal_GrantData"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_georgia_depart_rows.get",
  "inputs": {
    "service": "BEAD_Portal_GrantData",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

