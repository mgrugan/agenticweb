# Wisconsin Department of Public Instruction

Public records and map data published by Wisconsin Department of Public Instruction in the United States: ASSETS WEB 5 19 25 WFL1, Chippewa Valley Bike Routes Public Map WFL1, Chippewa Falls Boundary.

- **Category:** government
- **Website:** https://services6.arcgis.com/VRN2bGr6Ezohdszr/arcgis/rest/services
- **API:** https://services6.arcgis.com/VRN2bGr6Ezohdszr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Department of Public Instru…

`government.usgis_wisconsin_depa_services.list` · `GET /services` · passed 3/3 live tests, ~188 ms

List the map data services published by Wisconsin Department of Public Instruction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wisconsin_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ASSETS WEB 5 19 25 WFL1 (Wisconsin Department of Public Instruction)

`government.usgis_wisconsin_depa_top1.get` · `GET /services/ASSETS_WEB_5_19_25_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

RORP assets for HUB site.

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
  "action": "government.usgis_wisconsin_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Chippewa Valley Bike Routes Public Map WFL1 (Wisconsin Department of Public I…

`government.usgis_wisconsin_depa_top2.get` · `GET /services/Chippewa_Valley_Bike_Routes___Public_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

The Chippewa Valley Bike Routes system is a cooperative effort from Chippewa and Eau Claire counties, the cities of Altoona, Chippewa Falls, and Eau Claire, the Village of Lake Hallie, Bike Chippewa Valley, and the Chippewa-Eau Claire MPO. The regional 20-route system uses color-coded and numbered s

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
  "action": "government.usgis_wisconsin_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Chippewa Falls Boundary (Wisconsin Department of Public Instruction)

`government.usgis_wisconsin_depa_top3.get` · `GET /services/Chippewa_Falls_Boundary/FeatureServer/1/query` · passed 3/3 live tests, ~86 ms

[This data has been collected in regards to state statute 5.15(4)(br)1. Municipal clerks within 5 days of any boundary change need to notify the county clerk. 5.15(4)(b) Within 5 days after adoption or enactment of an ordinance or resolution under this section or any amendment thereto, the municip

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
  "action": "government.usgis_wisconsin_depa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wisconsin Department of Public Inst…

`government.usgis_wisconsin_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Wisconsin Department of Public Instruction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ASSETS_WEB_5_19_25_WFL1"` |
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
  "action": "government.usgis_wisconsin_depa_rows.get",
  "inputs": {
    "service": "ASSETS_WEB_5_19_25_WFL1",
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

