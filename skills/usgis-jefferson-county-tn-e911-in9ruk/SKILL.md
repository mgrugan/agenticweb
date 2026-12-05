# Jefferson County TN E911

Public records and map data published by Jefferson County TN E911 in the United States: JeffersonAddresses, Jeff Co Roads, AECBoardDistricts.

- **Category:** government
- **Website:** https://services7.arcgis.com/in9ruKxwZKI20efQ/arcgis/rest/services
- **API:** https://services7.arcgis.com/in9ruKxwZKI20efQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jefferson County TN E911

`government.usgis_jefferson_coun_services.list` · `GET /services` · passed 3/3 live tests, ~205 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_jefferson_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### JeffersonAddresses (Jefferson County TN E911)

`government.usgis_jefferson_coun_top1.get` · `GET /services/JeffersonAddresses/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Addresses for Jefferson County TN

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
  "action": "government.usgis_jefferson_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Jeff Co Roads (Jefferson County TN E911)

`government.usgis_jefferson_coun_top2.get` · `GET /services/Jeff_Co_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Jeff Co Roads maintained by Jefferson County E 911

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
  "action": "government.usgis_jefferson_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AECBoardDistricts (Jefferson County TN E911)

`government.usgis_jefferson_coun_top3.get` · `GET /services/AECBoardDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

AEC Board Districts. Boundaries of the 9 board districts guiding Appalachian Electric Cooperative in New Market, Tennessee.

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
  "action": "government.usgis_jefferson_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Jefferson County TN E911

`government.usgis_jefferson_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"JeffersonAddresses"` |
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
  "action": "government.usgis_jefferson_coun_rows.get",
  "inputs": {
    "service": "JeffersonAddresses",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

