# Winston-Salem Recreation and Parks Department

Public records and map data published by Winston-Salem Recreation and Parks Department in the United States: Assets, Winston Salem Northern Beltway, Winston Salem Northern Beltway West.

- **Category:** government
- **Website:** https://services.arcgis.com/XAnuVx6VEMybNvyd/arcgis/rest/services
- **API:** https://services.arcgis.com/XAnuVx6VEMybNvyd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Winston-Salem Recreation and Parks De…

`government.usgis_winston_salem_services.list` · `GET /services` · passed 3/3 live tests, ~545 ms

List the map data services published by Winston-Salem Recreation and Parks Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_winston_salem_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Assets (Winston-Salem Recreation and Parks Department)

`government.usgis_winston_salem_top1.get` · `GET /services/Public_Interactive_Maps/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

Public Interactive Map for the Recreation and Parks Department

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
  "action": "government.usgis_winston_salem_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Winston Salem Northern Beltway (Winston-Salem Recreation and Parks Department)

`government.usgis_winston_salem_top2.get` · `GET /services/Winston_Salem_Northern_Beltway/FeatureServer/0/query` · passed 3/3 live tests, ~250 ms

The sections of the Winston Salem Northern Beltway including, proposed west and completed.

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
  "action": "government.usgis_winston_salem_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Winston Salem Northern Beltway West (Winston-Salem Recreation and Parks Depar…

`government.usgis_winston_salem_top3.get` · `GET /services/WSNB_West/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

The western leg of the proposed Winston-Salem Northern Beltway in Forsyth County, North Carolina.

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
  "action": "government.usgis_winston_salem_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Winston-Salem Recreation and Parks …

`government.usgis_winston_salem_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~116 ms

Get rows from any data layer published by Winston-Salem Recreation and Parks Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Interactive_Maps"` |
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
  "action": "government.usgis_winston_salem_rows.get",
  "inputs": {
    "service": "Public_Interactive_Maps",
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

